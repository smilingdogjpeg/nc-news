const { fetchCommentsByArticleID, newComment, updateCommentVoteCount, removeComment } = require(`../models/comments.models`)
const { checkArticleExists } = require(`../models/articles.models`)

const getCommentsByArticleID = (req, res, next) => {
    const { article_id } = req.params
    Promise.all([fetchCommentsByArticleID(article_id), checkArticleExists(article_id)])
        .then(([comments]) => {
        res.status(200).send({ comments })
    })
        .catch(next)
}

const addCommentToArticle = (req, res, next) => {
  const { article_id } = req.params;
  const { username, body } = req.body;

  return newComment(article_id, username, body)
    .then((comment) => {
      res.status(201).send({ comment });
    })
    .catch(next);
};

const updateVotesByCommentID = (req, res, next) => {
    const { comment_id } = req.params
    const { inc_votes } = req.body
    return updateCommentVoteCount(comment_id, inc_votes).then((comment) => {
        res.status(200).send({ comment })
    })
        .catch(next)
}

const deleteComment = (req, res, next) => {
    const { comment_id } = req.params
    removeComment(comment_id)
        .then((deletedComment) => {
            if (!deletedComment) {
                return res.status(404).send({ msg: "Comment Not Found" });
            }
            res.status(204).send()
        })
        .catch(next)
}

module.exports = { getCommentsByArticleID, addCommentToArticle, updateVotesByCommentID, deleteComment }