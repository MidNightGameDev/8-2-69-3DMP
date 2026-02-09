router.post('/', async (req, res) => {
    const post = await Post.findById(req.query.id);
    req.query.type === 'like' ? post.likes++ : post.dislikes++;
    await post.save();
    res.json(post);
});
