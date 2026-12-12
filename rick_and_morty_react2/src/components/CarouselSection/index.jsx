import React, { useRef } from 'react';

export const CarouselSection = ({
  title,
  children,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
}) => {
  const trackRef = useRef(null);

  const handleScroll = async (direction) => {
    const el = trackRef.current;
    if (!el) return;

    const step = Math.max(260, Math.floor(el.clientWidth * 0.75));

    if (direction === 'right') {
      const distanceToEnd = el.scrollWidth - (el.scrollLeft + el.clientWidth);
      const isAtEnd = distanceToEnd <= 12;

      if ((isAtEnd || distanceToEnd < step) && hasMore && !isLoadingMore && onLoadMore) {
        await onLoadMore();
        requestAnimationFrame(() => {
          el.scrollBy({ left: step, behavior: 'smooth' });
        });
        return;
      }
    }

    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  };

  const controlsStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  };

  const buttonStyle = {
    padding: '6px 12px',
    borderRadius: '8px',
    border: '1px solid #444',
    background: '#1e1e24',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '15px',
    lineHeight: 1,
  };

  const trackStyle = {
    display: 'flex',
    flexDirection: 'row',
    gap: '16px',
    overflowX: 'auto',
    scrollBehavior: 'smooth',
    padding: '6px 2px 14px',
    scrollbarWidth: 'none',
  };

  return (
    <section style={{ marginBottom: '32px' }}>
      <div style={headerStyle}>
        <h2 style={{ fontSize: '20px', fontWeight: 600 }}>{title}</h2>
        <div style={controlsStyle}>
          {isLoadingMore && (
            <span style={{ fontSize: '13px', color: '#94a3b8' }}>Загрузка...</span>
          )}
          <button
            type="button"
            style={buttonStyle}
            onClick={() => handleScroll('left')}
            aria-label={`Прокрутить ${title} влево`}
          >
            ←
          </button>
          <button
            type="button"
            style={buttonStyle}
            onClick={() => handleScroll('right')}
            aria-label={`Прокрутить ${title} вправо`}
          >
            →
          </button>
        </div>
      </div>

      <div ref={trackRef} style={trackStyle}>
        {children}
      </div>
    </section>
  );
};