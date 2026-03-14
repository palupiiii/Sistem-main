import AnswerView from '@/views/AnswerView.vue';
import AuthorView from '@/views/AuthorView.vue';
import ContactUsView from '@/views/ContactUsView.vue';
import PrivacyView from '@/views/PrivacyView.vue';
import { createRouter, createWebHistory } from 'vue-router';
import AboutUsView from '../views/AboutUsView.vue';
import BlogPostView from '../views/BlogPostView.vue';
import BlogView from '../views/BlogView.vue';
import CategoryView from '../views/CategoryView.vue';
import HomeView from '../views/HomeView.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/blog', component: BlogView },
  { path: '/about-us', component: AboutUsView },
  { path: '/blog/post', component: BlogPostView },
  { path: '/category', component: CategoryView },
  { path: '/author', component: AuthorView },
  { path: '/contact-us', component: ContactUsView },
  { path: '/privacy', component: PrivacyView },
  { path: '/answer', component: AnswerView}
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
