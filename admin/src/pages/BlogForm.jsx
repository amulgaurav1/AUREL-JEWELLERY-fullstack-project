import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function BlogForm() {
    const { slug } = useParams();
    const isEdit = Boolean(slug);
    const navigate = useNavigate();

    const [form, setForm] = useState({ title: '', slug: '', content: '', is_published: true });
    const [coverFile, setCoverFile] = useState(null);
    const [existingCover, setExistingCover] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isEdit) {
            api.get(`/blog/${slug}/`).then((res) => {
                const p = res.data;
                setForm({ title: p.title, slug: p.slug, content: p.content, is_published: p.is_published });
                setExistingCover(p.cover_image || '');
            });
        }
    }, [slug]);

    const autoSlug = (title) =>
        title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const handleTitleChange = (e) => {
        const title = e.target.value;
        setForm((prev) => ({ ...prev, title, slug: isEdit ? prev.slug : autoSlug(title) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        const formData = new FormData();
        formData.append('title', form.title);
        formData.append('slug', form.slug);
        formData.append('content', form.content);
        formData.append('is_published', form.is_published);
        if (coverFile) formData.append('cover_image', coverFile);

        try {
            if (isEdit) {
                await api.patch(`/blog/${slug}/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            } else {
                await api.post('/blog/', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
            }
            navigate('/blog');
        } catch (err) {
            setError(JSON.stringify(err.response?.data) || 'Failed to save post.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-2xl">
            <h1 className="font-display text-3xl mb-8">{isEdit ? 'Edit Post' : 'New Post'}</h1>

            {error && <p className="text-red-700 text-sm mb-6 bg-red-50 border border-red-200 rounded-md p-3">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50">Title</label>
                    <input
                        value={form.title} onChange={handleTitleChange} required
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
                    <label className="text-xs uppercase tracking-widest text-ink/50">Content</label>
                    <textarea
                        value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required rows={10}
                        className="w-full border border-line rounded-md px-4 py-2 mt-1 text-sm focus:outline-none focus:border-gold"
                    />
                </div>

                <div>
                    <label className="text-xs uppercase tracking-widest text-ink/50 block mb-2">Cover Image</label>
                    {existingCover && (
                        <img src={existingCover} alt="" className="w-full h-40 object-cover rounded-md mb-2" />
                    )}
                    <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files[0])} className="text-sm" />
                </div>

                <label className="flex items-center gap-2 text-sm">
                    <input
                        type="checkbox" checked={form.is_published}
                        onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                    />
                    Published (visible on storefront)
                </label>

                <button
                    type="submit" disabled={saving}
                    className="bg-emerald text-ivory px-8 py-3 text-sm uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors duration-300 disabled:opacity-50"
                >
                    {saving ? 'Saving…' : isEdit ? 'Update Post' : 'Publish Post'}
                </button>
            </form>
        </div>
    );
}