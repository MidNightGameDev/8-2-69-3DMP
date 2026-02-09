module.exports = mongoose.model('Post', new mongoose.Schema({
    title: String,
    modelData: Object,
    likes: { type: Number, default: 0 },
    dislikes: { type: Number, default: 0 }
}));
