module.exports = mongoose.model('Comment', new mongoose.Schema({
    post_id: mongoose.Schema.Types.ObjectId,
    text: String,
    created_at: Date
}));
