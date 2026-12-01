import React, { useState, useEffect, useCallback } from 'react';
import { mainAPI } from '../services';
import { CharacterCard } from '../components/CharacterCard';
import { EpisodeCard } from '../components/EpisodeCard';
import { LocationCard } from '../components/LocationCard';
import { CarouselSection } from '../components/CarouselSection';

const getNextPageNumber = (nextUrl) => {
  if (!nextUrl) return null;
  try {
    const url = new URL(nextUrl);
    const pageParam = url.searchParams.get('page');
    return pageParam ? Number(pageParam) : null;
  } catch {
    return null;
  }
};

const mergeUniqueById = (prevList, incomingList) => {
  const map = new Map(prevList.map((item) => [Number(item.id), item]));
  for (const item of incomingList) {
    map.set(Number(item.id), item);
  }
  return Array.from(map.values());
};

export const HomePage = () => {
  const [characters, setCharacters] = useState([]);
  const [nextCharacterPage, setNextCharacterPage] = useState(null);
  const [loadingCharacters, setLoadingCharacters] = useState(false);

  const [episodes, setEpisodes] = useState([]);
  const [nextEpisodePage, setNextEpisodePage] = useState(null);
  const [loadingEpisodes, setLoadingEpisodes] = useState(false);

  const [locations, setLocations] = useState([]);
  const [nextLocationPage, setNextLocationPage] = useState(null);
  const [loadingLocations, setLoadingLocations] = useState(false);

  useEffect(() => {
    mainAPI.getAllCharacter(1).then((response) => {
      const results = response?.data?.results ?? [];
      const initialTopSix = results
        .filter((el) => Number(el.id) >= 1)
        .sort((a, b) => Number(a.id) - Number(b.id))
        .slice(0, 6);

      setCharacters(initialTopSix);
      setNextCharacterPage(getNextPageNumber(response?.data?.info?.next));
    });

    mainAPI.getAllEpisodes(1).then((response) => {
      const results = response?.data?.results ?? [];
      const initialTopSix = results
        .filter((ep) => Number(ep.id) >= 1)
        .sort((a, b) => Number(a.id) - Number(b.id))
        .slice(0, 6);

      setEpisodes(initialTopSix);
      setNextEpisodePage(getNextPageNumber(response?.data?.info?.next));
    });

    mainAPI.getAllLocations(1).then((response) => {
      const results = response?.data?.results ?? [];
      const initialTopSix = results
        .filter((loc) => Number(loc.id) >= 1)
        .sort((a, b) => Number(a.id) - Number(b.id))
        .slice(0, 6);

      setLocations(initialTopSix);
      setNextLocationPage(getNextPageNumber(response?.data?.info?.next));
    });
  }, []);

  const loadMoreCharacters = useCallback(async () => {
    if (!nextCharacterPage || loadingCharacters) return;
    setLoadingCharacters(true);
    try {
      const response = await mainAPI.getAllCharacter(nextCharacterPage);
      const results = response?.data?.results ?? [];
      setCharacters((prev) => mergeUniqueById(prev, results));
      setNextCharacterPage(getNextPageNumber(response?.data?.info?.next));
    } finally {
      setLoadingCharacters(false);
    }
  }, [nextCharacterPage, loadingCharacters]);

  const loadMoreEpisodes = useCallback(async () => {
    if (!nextEpisodePage || loadingEpisodes) return;
    setLoadingEpisodes(true);
    try {
      const response = await mainAPI.getAllEpisodes(nextEpisodePage);
      const results = response?.data?.results ?? [];
      setEpisodes((prev) => mergeUniqueById(prev, results));
      setNextEpisodePage(getNextPageNumber(response?.data?.info?.next));
    } finally {
      setLoadingEpisodes(false);
    }
  }, [nextEpisodePage, loadingEpisodes]);

  const loadMoreLocations = useCallback(async () => {
    if (!nextLocationPage || loadingLocations) return;
    setLoadingLocations(true);
    try {
      const response = await mainAPI.getAllLocations(nextLocationPage);
      const results = response?.data?.results ?? [];
      setLocations((prev) => mergeUniqueById(prev, results));
      setNextLocationPage(getNextPageNumber(response?.data?.info?.next));
    } finally {
      setLoadingLocations(false);
    }
  }, [nextLocationPage, loadingLocations]);

  return (
    <div style={{ padding: '24px', width: '100%' }}>
      <CarouselSection
        title="Персонажи"
        onLoadMore={loadMoreCharacters}
        hasMore={Boolean(nextCharacterPage)}
        isLoadingMore={loadingCharacters}
      >
        {characters.map((el) => (
          <CharacterCard key={el.id} el={el} />
        ))}
      </CarouselSection>

      <CarouselSection
        title="Эпизоды"
        onLoadMore={loadMoreEpisodes}
        hasMore={Boolean(nextEpisodePage)}
        isLoadingMore={loadingEpisodes}
      >
        {episodes.map((ep) => (
          <EpisodeCard key={ep.id} episode={ep} />
        ))}
      </CarouselSection>

      <CarouselSection
        title="Локации"
        onLoadMore={loadMoreLocations}
        hasMore={Boolean(nextLocationPage)}
        isLoadingMore={loadingLocations}
      >
        {locations.map((loc) => (
          <LocationCard key={loc.id} location={loc} />
        ))}
      </CarouselSection>
    </div>
  );
};