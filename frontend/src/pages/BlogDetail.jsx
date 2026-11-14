import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function BlogDetail() {
    const { slug } = useParams();
    const { user } = useAuth(); // Prefill info if logged in

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    // Comment States
    const [comments, setComments] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [loadingComments, setLoadingComments] = useState(false);

    // Form States
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        comment: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [formMessage, setFormMessage] = useState({ type: '', text: '' });

    // 1. Fetch Post Data
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        api.get(`/blog/${slug}/`)
            .then((res) => {
                setPost(res.data);
                // Since the serializer includes initial comments, we can set them directly
                // or fetch from the paginated endpoint. We'll rely on the paginated endpoint below.
            })
            .catch(() => setPost(null))
            .finally(() => setLoading(false));
    }, [slug]);

    // 2. Fetch Paginated Comments
    useEffect(() => {
        if (!post?.id) return;

        setLoadingComments(true);
        api.get(`/comments/?post=${post.id}&page=${page}`)
            .then((res) => {
                // DRF Paginated response check
                const results = res.data.results || res.data;

                if (page === 1) {
                    setComments(results);
                } else {
                    setComments((prev) => [...prev, ...results]);
                }

                // If there's a 'next' URL, we have more comments
                setHasMore(!!res.data.next);
            })
            .catch((err) => console.error(err))
            .finally(() => setLoadingComments(false));
    }, [post?.id, page]);

    const handleLoadMore = () => {
        if (hasMore && !loadingComments) {
            setPage((prev) => prev + 1);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setFormMessage({ type: '', text: '' });

        try {
            const res = await api.post('/comments/', {
                post: post.id,
                name: formData.name,
                email: formData.email,
                comment: formData.comment
            });

            // Add the new comment to the top of the list
            setComments((prev) => [res.data, ...prev]);

            // Reset form
            setFormData(prev => ({ ...prev, comment: '' }));
            setFormMessage({ type: 'success', text: 'Thank you. Your comment has been posted.' });

            // Clear success message after 5 seconds
            setTimeout(() => setFormMessage({ type: '', text: '' }), 5000);
        } catch (error) {
            setFormMessage({
                type: 'error',
                text: error.response?.data?.detail || 'Failed to post comment. Please try again.'
            });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <p className="py-32 text-center text-gold text-sm tracking-widest uppercase">Loading…</p>;
    if (!post) return <p className="py-32 text-center text-ink/70">Post not found.</p>;

    return (
        <div className="max-w-8xl mx-auto lg:mx-22 px-6 py-16 lg:py-24">

            {/* --- BLOG CONTENT --- */}
            <article className="mb-20 border-b border-line pb-16">
                {post.cover_image && (
                    <div className="aspect-[16/9] sm:aspect-[2/1] bg-blush overflow-hidden mb-10 rounded-xl">
                        <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                )}
                <div className="text-center mb-10">
                    <p className="text-xs uppercase tracking-widest text-gold font-medium mb-4">
                        {new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        {post.author_name && ` · BY ${post.author_name.toUpperCase()}`}
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl text-ink leading-tight mb-8">
                        {post.title}
                    </h1>
                </div>
                <div className="prose prose-neutral max-w-none text-ink/80 leading-loose whitespace-pre-line font-light">
                    {post.content}
                </div>
            </article>

            {/* --- COMMENTS SECTION --- */}
            <section className="pt-8">
                <h2 className="font-display text-2xl text-ink mb-10">
                    Comments ({post.comments_count || comments.length})
                </h2>

                {/* Comment Form */}
                <div className="bg-ivory/50 border border-line p-6 sm:p-8 rounded-xl mb-16">
                    <h3 className="text-sm uppercase tracking-widest text-ink font-semibold mb-6">Leave a Reply</h3>

                    <form onSubmit={handleCommentSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-ink/60 mb-2">Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full bg-white border border-line px-4 py-3 text-sm text-ink focus:outline-none focus:border-neutral-900 transition-colors"
                                    placeholder="Your full name"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-ink/60 mb-2">Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full bg-white border border-line px-4 py-3 text-sm text-ink focus:outline-none focus:border-neutral-900 transition-colors"
                                    placeholder="Your email address"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-ink/60 mb-2">Comment *</label>
                            <textarea
                                name="comment"
                                required
                                rows="4"
                                value={formData.comment}
                                onChange={handleInputChange}
                                className="w-full bg-white border border-line px-4 py-3 text-sm text-ink focus:outline-none focus:border-neutral-900 transition-colors resize-y"
                                placeholder="Write your thoughts here..."
                            ></textarea>
                        </div>

                        {formMessage.text && (
                            <div className={`text-xs tracking-wide px-4 py-3 text-center rounded ${formMessage.type === 'success' ? 'bg-emerald/10 text-emerald' : 'bg-red-50 text-red-600'}`}>
                                {formMessage.text}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="bg-neutral-900 hover:bg-gold text-white hover:text-ink px-8 py-3.5 text-xs uppercase tracking-widest font-semibold transition-all duration-300 disabled:opacity-50"
                        >
                            {submitting ? 'Posting...' : 'Post Comment'}
                        </button>
                    </form>
                </div>

                {/* Comment List */}
                <div className="space-y-8">
                    {comments.length === 0 ? (
                        <p className="text-ink/50 text-sm italic">No comments yet. Be the first to share your thoughts!</p>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="flex gap-4 sm:gap-6 border-b border-line/50 pb-8 last:border-0">
                                {/* Avatar placeholder */}
                                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center shrink-0">
                                    <span className="font-display text-xl text-gold">
                                        {comment.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                                        <h4 className="font-medium text-ink text-sm">{comment.name}</h4>
                                        <span className="text-[11px] text-ink/40 uppercase tracking-wider">
                                            {new Date(comment.created_at).toLocaleDateString('en-IN', {
                                                day: 'numeric', month: 'short', year: 'numeric'
                                            })}
                                        </span>
                                    </div>
                                    <p className="text-sm text-ink/70 leading-relaxed whitespace-pre-line font-light">
                                        {comment.comment}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Pagination Load More Button */}
                {hasMore && (
                    <div className="text-center mt-12">
                        <button
                            onClick={handleLoadMore}
                            disabled={loadingComments}
                            className="border border-line hover:border-neutral-900 text-ink px-8 py-3 text-xs uppercase tracking-widest font-medium transition-colors disabled:opacity-50"
                        >
                            {loadingComments ? 'Loading...' : 'Load More Comments'}
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
}