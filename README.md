This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```
preamble_next
├─ .env
├─ README.md
├─ analytics
│  └─ pageTrackng.tsx
├─ app
│  ├─ (root)
│  │  ├─ (current-affairs)
│  │  │  ├─ ca-quiz
│  │  │  │  ├─ [caType]
│  │  │  │  │  └─ [weeklyCaSlug]
│  │  │  │  │     └─ page.tsx
│  │  │  │  ├─ analytics
│  │  │  │  │  └─ [caType]
│  │  │  │  │     └─ [weeklyCaSlug]
│  │  │  │  │        └─ page.tsx
│  │  │  │  ├─ answer-key
│  │  │  │  │  └─ [caType]
│  │  │  │  │     └─ [examCaSlug]
│  │  │  │  │        └─ [weeklyCaSlug]
│  │  │  │  │           └─ page.tsx
│  │  │  │  └─ leaderboard
│  │  │  │     └─ [caType]
│  │  │  │        └─ [weeklyCaSlug]
│  │  │  │           └─ page.tsx
│  │  │  ├─ ca-quiz-start
│  │  │  │  └─ [caType]
│  │  │  │     └─ [mainCategorySlug]
│  │  │  │        └─ [weeklyCaSlug]
│  │  │  │           └─ page.tsx
│  │  │  └─ current-affairs
│  │  │     ├─ [caType]
│  │  │     │  └─ [mainCategorySlug]
│  │  │     │     ├─ page.tsx
│  │  │     │     └─ quiz-list
│  │  │     │        └─ [weeklyCaSlug]
│  │  │     │           └─ page.tsx
│  │  │     ├─ daily-news
│  │  │     │  ├─ [mainCategorySlug]
│  │  │     │  │  └─ page.tsx
│  │  │     │  └─ page.tsx
│  │  │     ├─ news-details
│  │  │     │  └─ [newsSlug]
│  │  │     │     └─ [language_type]
│  │  │     │        └─ page.tsx
│  │  │     ├─ page.tsx
│  │  │     └─ psc-details
│  │  │        └─ [newsSlug]
│  │  │           └─ page.tsx
│  │  ├─ (home)
│  │  │  ├─ DiscoverLearning.tsx
│  │  │  ├─ DownloadPlatform.tsx
│  │  │  ├─ Hero.tsx
│  │  │  ├─ Home.tsx
│  │  │  ├─ SubBanner.tsx
│  │  │  ├─ chooseYourPath
│  │  │  │  ├─ ChoosePathTabMain.tsx
│  │  │  │  └─ ChooseYourPath.tsx
│  │  │  ├─ courseSlider
│  │  │  │  ├─ CourseSlider.tsx
│  │  │  │  └─ CourseSliderContainer.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ productSlider
│  │  │  │  ├─ ProductSlider.tsx
│  │  │  │  ├─ ProductSliderCard.tsx
│  │  │  │  ├─ ProductSliderCardSkeleton.tsx
│  │  │  │  └─ ProductSliderContainer.tsx
│  │  │  └─ testimonials
│  │  │     ├─ OurLearners.tsx
│  │  │     └─ TestimonialGrid.tsx
│  │  ├─ about
│  │  │  ├─ About.tsx
│  │  │  ├─ AboutHero.tsx
│  │  │  ├─ Faq.tsx
│  │  │  ├─ OurCoreBeliefs.tsx
│  │  │  ├─ OurTeam.tsx
│  │  │  └─ page.tsx
│  │  ├─ all-courses
│  │  │  └─ page.tsx
│  │  ├─ blog
│  │  │  └─ [slug]
│  │  │     ├─ BlogDetails.tsx
│  │  │     ├─ BlogDetailsPageContainer.tsx
│  │  │     └─ page.tsx
│  │  ├─ blogs
│  │  │  ├─ Blog.css
│  │  │  ├─ BlogGroup.tsx
│  │  │  ├─ BlogLayout.tsx
│  │  │  ├─ BlogsContainer.tsx
│  │  │  ├─ FilterBar.tsx
│  │  │  ├─ author
│  │  │  │  └─ [author_slug]
│  │  │  │     └─ page.tsx
│  │  │  ├─ category
│  │  │  │  └─ [categoryName]
│  │  │  │     └─ page.tsx
│  │  │  ├─ page.tsx
│  │  │  └─ tag
│  │  │     └─ [tagName]
│  │  │        └─ page.tsx
│  │  ├─ cart
│  │  │  ├─ MyCart.tsx
│  │  │  └─ page.tsx
│  │  ├─ checkout
│  │  │  ├─ AddAddressModal.tsx
│  │  │  ├─ CheckOutPage.tsx
│  │  │  ├─ [checkoutId]
│  │  │  │  └─ page.tsx
│  │  │  └─ checkOutPayment
│  │  │     ├─ CheckOutCoupon.tsx
│  │  │     ├─ CheckOutPaymentFailed.tsx
│  │  │     └─ CheckOutPaymentSuccess.tsx
│  │  ├─ contact
│  │  │  ├─ Contact.tsx
│  │  │  ├─ ContactForm.tsx
│  │  │  ├─ MapLocation.tsx
│  │  │  └─ page.tsx
│  │  ├─ course
│  │  │  ├─ courseFilterPage
│  │  │  │  ├─ CourseFilterPage.tsx
│  │  │  │  └─ CourseFilterResults.tsx
│  │  │  ├─ coursePayment
│  │  │  │  ├─ CoursePaymentFailed.tsx
│  │  │  │  └─ CoursePaymentSuccess.tsx
│  │  │  └─ coursePurchased
│  │  │     └─ PurchasedCourses.tsx
│  │  ├─ course-details
│  │  │  └─ [course_slug]
│  │  │     ├─ CourseCoupon.tsx
│  │  │     ├─ CourseDetailInstructors.tsx
│  │  │     ├─ CourseDetailOverView.tsx
│  │  │     ├─ CourseDetailReview.tsx
│  │  │     ├─ CourseDetailSubjects.tsx
│  │  │     ├─ CourseDetails.tsx
│  │  │     └─ page.tsx
│  │  ├─ course-payment
│  │  │  ├─ failure
│  │  │  │  └─ page.tsx
│  │  │  └─ success
│  │  │     └─ page.tsx
│  │  ├─ current-affairs-old
│  │  │  ├─ CAQuizLIst.tsx
│  │  │  ├─ CurrentAffairs.tsx
│  │  │  ├─ CurrentAffairsCategoryTab.tsx
│  │  │  ├─ ca-quiz
│  │  │  │  ├─ CaMCQ.tsx
│  │  │  │  ├─ CaMCQAnswerKey.tsx
│  │  │  │  ├─ CaQuestionSelector.tsx
│  │  │  │  ├─ CaQuizAnalytics.tsx
│  │  │  │  ├─ CaQuizAnswerKey.tsx
│  │  │  │  ├─ CaQuizCompletedResult.tsx
│  │  │  │  ├─ CaQuizInstructions.tsx
│  │  │  │  ├─ CaQuizLayout.tsx
│  │  │  │  ├─ CaQuizLeaderBoard.tsx
│  │  │  │  ├─ CaQuizStartPage.tsx
│  │  │  │  ├─ CaQuizTimer.tsx
│  │  │  │  ├─ [caType]
│  │  │  │  │  └─ [weeklyCaSlug]
│  │  │  │  │     └─ page.tsx
│  │  │  │  ├─ analytics
│  │  │  │  │  └─ [caType]
│  │  │  │  │     └─ [weeklyCaSlug]
│  │  │  │  │        └─ page.tsx
│  │  │  │  ├─ answer-key
│  │  │  │  │  └─ [caType]
│  │  │  │  │     └─ [examCaSlug]
│  │  │  │  │        └─ [weeklyCaSlug]
│  │  │  │  │           └─ page.tsx
│  │  │  │  └─ leaderboard
│  │  │  │     └─ [caType]
│  │  │  │        └─ [weeklyCaSlug]
│  │  │  │           └─ page.tsx
│  │  │  ├─ ca-quiz-start
│  │  │  │  └─ [caType]
│  │  │  │     └─ [mainCategorySlug]
│  │  │  │        └─ [weeklyCaSlug]
│  │  │  │           └─ page.tsx
│  │  │  ├─ compilation
│  │  │  │  └─ Compilation.tsx
│  │  │  ├─ daily-news
│  │  │  │  ├─ DailyNews.tsx
│  │  │  │  ├─ DailyNewsDetails.tsx
│  │  │  │  ├─ DailyNewsFilter.tsx
│  │  │  │  ├─ DailyNewsResults.tsx
│  │  │  │  ├─ PscNewsDetails.tsx
│  │  │  │  ├─ [caType]
│  │  │  │  │  ├─ [mainCategorySlug]
│  │  │  │  │  │  ├─ page.tsx
│  │  │  │  │  │  └─ quiz-list
│  │  │  │  │  │     └─ [weeklyCaSlug]
│  │  │  │  │  │        └─ page.tsx
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ news-details
│  │  │  │  │  └─ [newsSlug]
│  │  │  │  │     └─ [language_type]
│  │  │  │  │        └─ page.tsx
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ psc-details
│  │  │  │     └─ [newsSlug]
│  │  │  │        └─ page.tsx
│  │  │  └─ page.tsx
│  │  ├─ exams
│  │  │  ├─ ExamDetails.tsx
│  │  │  ├─ ExamDetailsBanner.tsx
│  │  │  ├─ ExamDetailsLayout.tsx
│  │  │  ├─ ExamEligibilityFilter.tsx
│  │  │  ├─ Exams.tsx
│  │  │  ├─ ExamsCategoryTab.tsx
│  │  │  ├─ ExamsEligibilityModal.tsx
│  │  │  ├─ [examMainCategorySlug]
│  │  │  │  ├─ [examSubCategorySlug]
│  │  │  │  │  └─ page.tsx
│  │  │  │  └─ page.tsx
│  │  │  ├─ examDetailsLayouts
│  │  │  │  └─ UnifiedExamLayout.tsx
│  │  │  └─ page.tsx
│  │  ├─ layout.tsx
│  │  ├─ notfound
│  │  │  ├─ NotFoundPage.tsx
│  │  │  └─ page.tsx
│  │  ├─ order-fail
│  │  │  └─ page.tsx
│  │  ├─ order-success
│  │  │  └─ page.tsx
│  │  ├─ privacy-policy
│  │  │  └─ page.tsx
│  │  ├─ product-shop
│  │  │  ├─ ProductFilter.tsx
│  │  │  ├─ ProductFilterCard.tsx
│  │  │  ├─ ProductFilterResults.tsx
│  │  │  └─ page.tsx
│  │  ├─ productdetail
│  │  │  └─ [product_slug]
│  │  │     ├─ ProductDeatil.tsx
│  │  │     ├─ ProductDetailComponents
│  │  │     │  ├─ ProductDetailSectionOne.tsx
│  │  │     │  ├─ ProductDetailSectionThree.tsx
│  │  │     │  └─ ProductDetailSectionTwo.tsx
│  │  │     ├─ page.tsx
│  │  │     └─ productdeatil.css
│  │  ├─ profile
│  │  │  ├─ layout.tsx
│  │  │  ├─ myaddress
│  │  │  │  ├─ AddProfileAddress.tsx
│  │  │  │  └─ page.tsx
│  │  │  ├─ mycourses
│  │  │  │  └─ page.tsx
│  │  │  ├─ myexams
│  │  │  │  └─ page.tsx
│  │  │  ├─ myorders
│  │  │  │  ├─ MyOrderRating.tsx
│  │  │  │  ├─ MyOrderStepper.tsx
│  │  │  │  ├─ MyOrders.tsx
│  │  │  │  └─ page.tsx
│  │  │  ├─ myprofile
│  │  │  │  └─ page.tsx
│  │  │  └─ page.tsx
│  │  ├─ purchased-courses
│  │  │  └─ [razorpay_orderId]
│  │  │     └─ [orderid]
│  │  │        └─ page.tsx
│  │  ├─ purchased-test-series
│  │  │  └─ page.tsx
│  │  ├─ quick-links
│  │  │  ├─ QuickLinks.tsx
│  │  │  └─ page.tsx
│  │  ├─ quiz
│  │  │  ├─ MCQ.tsx
│  │  │  ├─ MCQAnswerKey.tsx
│  │  │  ├─ QuestionSelector.tsx
│  │  │  ├─ Quiz.tsx
│  │  │  ├─ QuizAnalytics.tsx
│  │  │  ├─ QuizAnswerKey.tsx
│  │  │  ├─ QuizCompletedResult.tsx
│  │  │  ├─ QuizInstructions.tsx
│  │  │  ├─ QuizLayout.tsx
│  │  │  ├─ QuizLeaderBoard.tsx
│  │  │  ├─ QuizList.tsx
│  │  │  ├─ QuizStartPage.tsx
│  │  │  ├─ QuizTimer.tsx
│  │  │  ├─ QuizTwo.tsx
│  │  │  ├─ [quizSlug]
│  │  │  │  └─ page.tsx
│  │  │  ├─ analytics
│  │  │  │  └─ [quizSlug]
│  │  │  │     └─ page.tsx
│  │  │  ├─ answer-key
│  │  │  │  └─ [quizSlug]
│  │  │  │     └─ [examSlug]
│  │  │  │        └─ page.tsx
│  │  │  └─ leaderboard
│  │  │     └─ [quizSlug]
│  │  │        └─ page.tsx
│  │  ├─ quiz-category
│  │  │  ├─ [mainCategorySlug]
│  │  │  │  ├─ [quizCategorySlug]
│  │  │  │  │  ├─ [quizSlug]
│  │  │  │  │  │  ├─ QuizStartPageUI.tsx
│  │  │  │  │  │  └─ page.tsx
│  │  │  │  │  └─ page.tsx
│  │  │  │  └─ page.tsx
│  │  │  └─ page.tsx
│  │  ├─ reading-room
│  │  │  ├─ ReadingRoom.tsx
│  │  │  ├─ ReadingRoomGallery.tsx
│  │  │  └─ page.tsx
│  │  ├─ refund-policy
│  │  │  └─ page.tsx
│  │  ├─ resources
│  │  │  ├─ Resources.tsx
│  │  │  ├─ ResourcesCategory.tsx
│  │  │  ├─ ResourcesPrdList.tsx
│  │  │  ├─ ResoursePagination.tsx
│  │  │  ├─ [resourceType]
│  │  │  │  └─ page.tsx
│  │  │  ├─ current-affairs-maps
│  │  │  │  ├─ CurrentAffairsMaps.tsx
│  │  │  │  └─ page.tsx
│  │  │  ├─ infographics
│  │  │  │  ├─ Infographics.tsx
│  │  │  │  └─ page.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ pdfs
│  │  │  │  ├─ PDFS.tsx
│  │  │  │  └─ page.tsx
│  │  │  ├─ resources_cms
│  │  │  │  └─ ResourceCMS.tsx
│  │  │  ├─ study-materials
│  │  │  │  ├─ StudyMaterials.tsx
│  │  │  │  └─ page.tsx
│  │  │  └─ study-through-maps
│  │  │     ├─ StudyThroughMaps.tsx
│  │  │     └─ page.tsx
│  │  ├─ terms-conditions
│  │  │  └─ page.tsx
│  │  ├─ terms_and_policy
│  │  │  ├─ DeleteAccountPolicy.tsx
│  │  │  ├─ PrivacyPolicy.tsx
│  │  │  ├─ RefundPolicy.tsx
│  │  │  └─ TermsAndConditions.tsx
│  │  ├─ test-series
│  │  │  ├─ TestSeries.tsx
│  │  │  ├─ TestSeriesCategoryTab.tsx
│  │  │  ├─ TestSeriesCourseDetails
│  │  │  │  ├─ TestSeriesCoupon.tsx
│  │  │  │  ├─ TestSeriesCourseDetailFaq.tsx
│  │  │  │  ├─ TestSeriesCourseDetailOverView.tsx
│  │  │  │  ├─ TestSeriesCourseDetailPage.tsx
│  │  │  │  ├─ TestSeriesCourseDetailReview.tsx
│  │  │  │  └─ TestSeriesDetailExams.tsx
│  │  │  ├─ TestSeriesDetails.tsx
│  │  │  ├─ TestSeriesDetailsBanner.tsx
│  │  │  ├─ TestSeriesDetailsLayout.tsx
│  │  │  ├─ TestSeriesDetailsLayouts
│  │  │  │  └─ TestSeriesLayout.tsx
│  │  │  ├─ [testSeriesMainCategorySlug]
│  │  │  │  └─ [testSeriesSlug]
│  │  │  │     └─ page.tsx
│  │  │  ├─ course-payment
│  │  │  │  ├─ failed
│  │  │  │  │  └─ page.tsx
│  │  │  │  └─ success
│  │  │  │     └─ page.tsx
│  │  │  ├─ details
│  │  │  │  └─ [testSeriesSlug]
│  │  │  │     └─ page.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ testSeriesCoursePurchased
│  │  │  │  └─ PurchasedTestSeriesCourses.tsx
│  │  │  └─ testSeriesPayment
│  │  │     ├─ TestSeriesCoursePaymentFailed.tsx
│  │  │     └─ TestSeriesCoursePaymentSuccess.tsx
│  │  ├─ testimonials
│  │  │  ├─ TestimonailPage.tsx
│  │  │  └─ page.tsx
│  │  └─ wishlist
│  │     ├─ WishList.tsx
│  │     └─ page.tsx
│  ├─ favicon.ico
│  ├─ globals.css
│  └─ layout.tsx
├─ components
│  ├─ comp-189.tsx
│  ├─ comp-488.tsx
│  ├─ payment
│  │  └─ RazorPay.tsx
│  ├─ shared
│  │  ├─ BlogCard.tsx
│  │  ├─ BreadCrumb.tsx
│  │  ├─ CAQuizCard.tsx
│  │  ├─ CategoryCard.tsx
│  │  ├─ CateogryHoverCard.tsx
│  │  ├─ CourseIntroVideoDialog.tsx
│  │  ├─ CoursePurchasedCard.tsx
│  │  ├─ CourseSliderCard.tsx
│  │  ├─ CourseSliderCardTwo.tsx
│  │  ├─ CourseVideoDialog.tsx
│  │  ├─ DailyNewsVideoDialog.tsx
│  │  ├─ FloatCard.tsx
│  │  ├─ Footer.tsx
│  │  ├─ Header.tsx
│  │  ├─ LanguageSelector.tsx
│  │  ├─ LoginComponent.tsx
│  │  ├─ Logo.tsx
│  │  ├─ MediaCard.tsx
│  │  ├─ MobileFooter.tsx
│  │  ├─ NoDataPage.tsx
│  │  ├─ PDFCard.tsx
│  │  ├─ PscMediaCard.tsx
│  │  ├─ QuizResultChart.tsx
│  │  ├─ ReadingRoomSeats.tsx
│  │  ├─ RegisterComponent.tsx
│  │  ├─ ResoursesHoverCard.tsx
│  │  ├─ ScrollToTop.tsx
│  │  ├─ SparkleButton.tsx
│  │  ├─ SquareCard.tsx
│  │  ├─ StarRating.tsx
│  │  ├─ StickyTab.tsx
│  │  ├─ StickyTabMobile.tsx
│  │  ├─ StudentsCountPill.tsx
│  │  ├─ StudentsCountRoundedRectangle.tsx
│  │  ├─ TestSeriesCard.tsx
│  │  ├─ TestimonialCard.tsx
│  │  └─ VideoDialog.tsx
│  └─ ui
│     ├─ accordion.tsx
│     ├─ avatar.tsx
│     ├─ breadcrumb.tsx
│     ├─ button.tsx
│     ├─ calendar-rac.tsx
│     ├─ checkbox.tsx
│     ├─ date-picker.tsx
│     ├─ dialog.tsx
│     ├─ drawer.tsx
│     ├─ dropdown-menu.tsx
│     ├─ label.tsx
│     ├─ pagination.tsx
│     ├─ progress.tsx
│     ├─ radio-group.tsx
│     ├─ select-custom.tsx
│     ├─ select.tsx
│     ├─ skeleton.tsx
│     └─ stepper.tsx
├─ components.json
├─ eslint.config.mjs
├─ lib
│  └─ utils.ts
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ pnpm-lock.yaml
├─ postcss.config.mjs
├─ public
│  ├─ assets
│  │  ├─ 404
│  │  │  └─ 404webpage.webp
│  │  ├─ SvgIcons.tsx
│  │  ├─ about
│  │  │  └─ graduate_boy.webp
│  │  ├─ course
│  │  │  ├─ lockedcourse.webp
│  │  │  ├─ lottie_success.json
│  │  │  └─ phones2.webp
│  │  ├─ current_affairs
│  │  │  ├─ daily_news.webp
│  │  │  ├─ daily_news_quiz.webp
│  │  │  ├─ monthly_news_comp.webp
│  │  │  ├─ monthly_news_comp_old.webp
│  │  │  ├─ monthly_news_quiz.webp
│  │  │  ├─ monthly_news_quiz_old.webp
│  │  │  ├─ open_book_question.webp
│  │  │  ├─ weekly_news.webp
│  │  │  ├─ weekly_news_comp.webp
│  │  │  ├─ weekly_news_comp_old.webp
│  │  │  ├─ weekly_news_quiz.webp
│  │  │  └─ weekly_news_quiz_old.webp
│  │  ├─ exams
│  │  │  ├─ category
│  │  │  │  ├─ kpsc.webp
│  │  │  │  ├─ school-corner.webp
│  │  │  │  ├─ teaching-exams.webp
│  │  │  │  └─ upsc.webp
│  │  │  ├─ cms
│  │  │  │  ├─ evening-batch.webp
│  │  │  │  └─ regular-batch.webp
│  │  │  ├─ details
│  │  │  │  ├─ details-bg.webp
│  │  │  │  ├─ emoji-happy.webp
│  │  │  │  └─ emoji-sad.webp
│  │  │  └─ subcategory
│  │  │     ├─ civil.webp
│  │  │     ├─ degree-level.webp
│  │  │     ├─ exam-calendar.webp
│  │  │     ├─ interview.webp
│  │  │     ├─ kas.webp
│  │  │     ├─ mains.webp
│  │  │     ├─ neet-school.webp
│  │  │     ├─ plus-two.webp
│  │  │     ├─ practice-quiz.webp
│  │  │     ├─ prelims.webp
│  │  │     ├─ school-tuition.webp
│  │  │     └─ tenth.webp
│  │  ├─ home
│  │  │  ├─ grid_bg.webp
│  │  │  ├─ hero_boy.webp
│  │  │  ├─ hero_boy2.webp
│  │  │  ├─ mobileimg.webp
│  │  │  ├─ noproducts.webp
│  │  │  ├─ pattern_bg.webp
│  │  │  └─ students
│  │  │     ├─ s1.webp
│  │  │     ├─ s2.webp
│  │  │     └─ s3.webp
│  │  ├─ login
│  │  │  └─ loginbg.webp
│  │  ├─ logo
│  │  │  ├─ preamble_favicon.webp
│  │  │  └─ preamblelogo.webp
│  │  ├─ nodata
│  │  │  ├─ no-data-1.webp
│  │  │  └─ no-data-2.webp
│  │  ├─ quiz
│  │  │  ├─ checked.webp
│  │  │  ├─ crown.webp
│  │  │  ├─ hourglass.webp
│  │  │  ├─ quizicon.webp
│  │  │  ├─ sady.webp
│  │  │  ├─ smiley.webp
│  │  │  └─ timer.webp
│  │  └─ resources
│  │     ├─ icon1.webp
│  │     ├─ icon2.webp
│  │     ├─ icon3.webp
│  │     ├─ icon4.webp
│  │     ├─ icon5.webp
│  │     ├─ icon6.webp
│  │     └─ icon7.webp
│  ├─ sitemap.xml
│  ├─ static
│  │  ├─ coursedetail
│  │  │  ├─ chapter.webp
│  │  │  ├─ i1.webp
│  │  │  ├─ i2.webp
│  │  │  ├─ i3.webp
│  │  │  └─ i4.webp
│  │  ├─ exam-details
│  │  │  └─ banner-image.webp
│  │  ├─ home
│  │  │  ├─ banner1.webp
│  │  │  ├─ banner2.webp
│  │  │  ├─ card1.webp
│  │  │  ├─ card2.webp
│  │  │  ├─ card3.webp
│  │  │  ├─ catbanner.webp
│  │  │  ├─ cicon1.webp
│  │  │  ├─ cicon2.webp
│  │  │  ├─ cicon3.webp
│  │  │  ├─ cicon4.webp
│  │  │  ├─ prd1.webp
│  │  │  ├─ prd2.webp
│  │  │  ├─ prd3.webp
│  │  │  ├─ prd4.webp
│  │  │  ├─ scicon1.webp
│  │  │  ├─ scicon2.webp
│  │  │  ├─ scicon3.webp
│  │  │  └─ scicon4.webp
│  │  └─ productdetail
│  │     └─ image 75.webp
│  └─ vite.svg
├─ services
│  └─ api.ts
├─ stores
│  ├─ authStore.ts
│  ├─ stateStore.ts
│  └─ useQuizStore.ts
├─ styles
│  ├─ App.css
│  ├─ CustomAudioPlayer.css
│  ├─ InfiniteScroll.css
│  ├─ cms-texteditor.css
│  ├─ index.css
│  └─ textEditor.css
├─ tsconfig.json
├─ types
│  ├─ declarations.d.ts
│  ├─ interfaces.ts
│  └─ razorpay.d.ts
└─ utils
   ├─ PreventInspect.tsx
   └─ QueryProvider.tsx

```
