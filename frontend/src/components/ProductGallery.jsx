import { useState } from 'react';

export default function ProductGallery({ product }) {
    const images = [product.image1, product.image2, product.image3, product.image4].filter(Boolean);
    const [active, setActive] = useState(0);

    if (images.length === 0) {
        return <div className="aspect-4/5 bg-blush" />;
    }

    return (
        <div>
            {/* Main image */}
            <div className="aspect-4/5 bg-blush overflow-hidden mb-4">
                <img
                    src={images[active]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setActive(i)}
                            className={`aspect-square overflow-hidden border-2 transition-colors ${active === i ? 'border-gold' : 'border-transparent hover:border-line'
                                }`}
                        >
                            <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}