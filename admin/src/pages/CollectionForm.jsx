import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function CollectionForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();

    const [allProducts, setAllProducts] = useState([]);
    const [form, setForm] = useState({ name: '', slug: '', description: '', is_active: true });
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [bannerFile, setBannerFile] = useState(null);
    const [existingBanner, setExistingBanner] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/products/').then((res) => setAllProducts(res.data.results || res.data));

        if (isEdit) {
            api.get(`/collections/${id}/`).then((res) => {
                const c = res.data;
                setForm({ name: c.name, slug: c.slug, description: c.description || '', is_active: c.is_active });
                setExistingBanner(c.banner_image || '');
                setSelectedProducts((c.products || []).map((p) => p.id));
            });
        }
    }, [id]);

    const autoSlug = (name) =>
        name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const handleNameChange = (e) => {
        const name = e.target.value;
        setForm((prev) => ({ ...prev, name, slug: isEdit ? prev.slug : autoSlug(name) }));
    };

    const toggleProduct = (productId) => {
        setSelectedProducts((prev) =>
            prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('slug', form.slug);
        formData.append('description', form.description);
        formData.append('is_active', form.is_active);
        if (bannerFile) formData.append('banner_image', bannerFile);
        selectedProducts.forEach((pid) => formData.append('products', pid));

        try {
            if (isEdit) {
                await api.patch(`/collections/${id}/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else {
                await api.post('/collections/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }
            navigate('/collections');
        } catch (err) {
            setError(JSON.stringify(err.response?.data) || 'Failed to save collection.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-2xl">
            <h1 className="font-display text-3xl mb-8">{isEdit ? 'Edit Collection' : 'New Collection'}</h1>

            {error && <p className="text-red-700 text-sm mb-6 bg-red-50 border border-red-200 rounded-md p-3">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50">Name</label>
                    <input
                        value={form.name} onChange={handleNameChange} required
                        className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                    />
                </div>

                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50">Slug</label>
                    <input
                        value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required
                        className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                    />
                </div>

                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50">Description</label>
                    <textarea
                        value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3}
                        className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                    />
                </div>

                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50 block mb-2">Banner Image</label>
                    {existingBanner && (
                        <img src={existingBanner} alt="" className="w-full h-40 object-cover rounded-md mb-2" />
                    )}
                    <input type="file" accept="image/*" onChange={(e) => setBannerFile(e.target.files[0])} className="text-sm" />
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox" checked={form.is_active}
                            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                        />
                        Active (visible on storefront)
                    </label>
                </div>

                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50 block mb-2">
                        Products in this Collection
                    </label>
                    <div className="border border-line rounded-md max-h-64 overflow-y-auto p-3 space-y-2">
                        {allProducts.map((p) => (
                            <label key={p.id} className="flex items-center gap-3 text-sm py-1">
                                <input
                                    type="checkbox"
                                    checked={selectedProducts.includes(p.id)}
                                    onChange={() => toggleProduct(p.id)}
                                />
                                {p.image1 && <img src={p.image1} alt="" className="w-8 h-8 object-cover rounded" />}
                                {p.name}
                            </label>
                        ))}
                    </div>
                    <p className="text-xs text-ink/40 mt-1">{selectedProducts.length} selected</p>
                </div>

                <button
                    type="submit" disabled={saving}
                    className="bg-emerald text-ivory px-8 py-3 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50"
                >
                    {saving ? 'Saving…' : isEdit ? 'Update Collection' : 'Create Collection'}
                </button>
            </form>
        </div>
    );
}