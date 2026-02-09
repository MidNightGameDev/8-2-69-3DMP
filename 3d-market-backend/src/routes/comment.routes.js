router.get('/', async (req, res) => {
    const comments = await Comment.find({ post_id: req.query.postId });
    res.json(comments);
});

router.post('/', async (req, res) => {
    const comment = await Comment.create({
        post_id: req.body.postId,
        text: req.body.text,
        created_at: new Date()
    });
    res.json(comment);
});
