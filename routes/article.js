const express = require('express')
const router = express.Router()

const articleController = require('../controllers/article');
const articleAdminContreoller = require('../controllers/admin/article')

router.get('/', articleController.getAllArticles);
router.get('/article/:slug', articleController.getArticleBySlug);

router.post('/admin/article/create', articleAdminContreoller.createArticle)

module.exports = router;