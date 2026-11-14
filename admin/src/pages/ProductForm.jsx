import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function ProductForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        name: '', description: '', price: '', category: '', metal_type: '', gemstone: '', stock: ''
    });
    const [images, setImages] = useState({ image1: null, image2: null, image3: null, image4: null });
    const [existingImages, setExistingImages] = useState({});
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/categories/').then((res) => setCategories(res.data.results || res.data));

        if (isEdit) {
            api.get(`/products/${id}/`).then((res) => {
                const p = res.data;
                setForm({
                    name: p.name,
                    description: p.description,
                    price: p.price,
                    category: p.category_id || p.category,
                    metal_type: p.metal_type || '',
                    gemstone: p.gemstone || '',
                });
                setExistingImages({ image1: p.image1, image2: p.image2, image3: p.image3, image4: p.image4 });
            });
        }
    }, [id]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleImageChange = (e) => {
        setImages({ ...images, [e.target.name]: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('description', form.description);
        formData.append('price', form.price);
        formData.append('category', form.category);
        formData.append('metal_type', form.metal_type);
        formData.append('gemstone', form.gemstone);
        Object.entries(images).forEach(([key, file]) => {
            if (file) formData.append(key, file);
        });

        try {
            if (isEdit) {
                await api.patch(`/products/${id}/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else {
                if (!images.image1) {
                    setError('First image is required.');
                    setSaving(false);
                    return;
                }
                await api.post('/products/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }
            navigate('/products');
        } catch (err) {
            setError(JSON.stringify(err.response?.data) || 'Failed to save product.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-2xl">
            <h1 className="font-display text-3xl mb-8">{isEdit ? 'Edit Product' : 'Add Product'}</h1>

            {error && <p className="text-red-700 text-sm mb-6 bg-red-50 border border-red-200 rounded-md p-3">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50">Name</label>
                    <input
                        name="name" value={form.name} onChange={handleChange} required
                        className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                    />
                </div>

                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50">Description</label>
                    <textarea
                        name="description" value={form.description} onChange={handleChange} required rows={4}
                        className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink/50">Price (₹)</label>
                        <input
                            name="price" type="number" step="0.01" value={form.price} onChange={handleChange} required
                            className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                        />
                    </div>

                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink/50">Stock</label>
                        <input
                            name="stock" type="number" value={form.stock} onChange={handleChange} required
                            className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                        />
                    </div>


                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink/50">Category</label>
                        <select
                            name="category" value={form.category} onChange={handleChange} required
                            className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                        >
                            <option value="">Select…</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink/50">Metal Type</label>
                        <input
                            name="metal_type" value={form.metal_type} onChange={handleChange}
                            placeholder="gold, silver, platinum…"
                            className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                        />
                    </div>
                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink/50">Gemstone</label>
                        <input
                            name="gemstone" value={form.gemstone} onChange={handleChange}
                            placeholder="diamond, emerald…"
                            className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                        />
                    </div>
                </div>

                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50 block mb-2">
                        Images {!isEdit && '(image 1 required)'}
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                        {['image1', 'image2', 'image3', 'image4'].map((key) => (
                            <div key={key}>
                                {existingImages[key] && (
                                    <img src={existingImages[key]} alt="" className="w-full aspect-square object-cover rounded-md mb-2" />
                                )}
                                <input
                                    type="file" name={key} accept="image/*" onChange={handleImageChange}
                                    className="text-xs w-full"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <button
                        type="submit" disabled={saving}
                        className="bg-emerald text-ivory px-8 py-3 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50"
                    >
                        {saving ? 'Saving…' : isEdit ? 'Update Product' : 'Create Product'}
                    </button>
                </div>
            </form>
        </div>
    );
}