import "./favorites.css";

const Favorites = ({ favorites, onSelectFavorite, onRemoveFavorite, isOpen }) => {
    return (
        <div className={`favorites-sidebar ${isOpen ? 'active' : ''}`}>
            <h3 className="favorites-title">Saved Cities</h3>
            {favorites.length === 0 ? (
                <div className="no-favorites">
                    <p>No saved cities yet</p>
                    <p className="hint">Click the ❤️ to save a city</p>
                </div>
            ) : (
                <div className="favorites-list">
                    {favorites.map((fav, index) => (
                        <div key={index} className="favorite-item">
                            <div
                                className="favorite-city"
                                onClick={() => onSelectFavorite(fav)}
                            >
                                <span className="favorite-name">{fav.city}</span>
                                {fav.temp !== undefined && (
                                    <span className="favorite-temp">{fav.temp}°</span>
                                )}
                            </div>
                            <button
                                className="remove-btn"
                                onClick={() => onRemoveFavorite(index)}
                                title="Remove"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;
