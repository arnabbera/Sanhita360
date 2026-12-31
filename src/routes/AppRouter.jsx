import LitigationPage from "../features/public/services/pages/LitigationPage";
import SearchMyCasesPage from "../features/public/searchMyCases/pages/SearchMyCasesPage";
import QAPage from "../features/public/qa/QAPage";
import RoyalEnfieldCaseStudyPage from "../features/public/caseStudies/RoyalEnfieldCaseStudyPage";
import MakeMyTripOyoGoaCaseStudyPage from "../features/public/caseStudies/MakeMyTripOyoGoaCaseStudyPage";
import RailwaysDeniedConfirmedBerthsCaseStudyPage from "../features/public/caseStudies/RailwaysDeniedConfirmedBerthsCaseStudyPage";
import TrainWashroomWaterShortageCaseStudyPage from "../features/public/caseStudies/TrainWashroomWaterShortageCaseStudyPage";
import BsnlLandlineDeficiencyCaseStudyPage from "../features/public/caseStudies/BsnlLandlineDeficiencyCaseStudyPage";
import KashmirFloodVehicleInsuranceCaseStudyPage from "../features/public/caseStudies/KashmirFloodVehicleInsuranceCaseStudyPage";
import CountryClubNoRefundCaseStudyPage from "../features/public/caseStudies/CountryClubNoRefundCaseStudyPage";
import NidhiDeviMishraCaseStudyPage from "../features/public/caseStudies/NidhiDeviMishraCaseStudyPage";
import OdishaAutoFareOverchargeCaseStudyPage from "../features/public/caseStudies/OdishaAutoFareOverchargeCaseStudyPage";
import ChandigarhCafeSodaMrpCaseStudyPage from "../features/public/caseStudies/ChandigarhCafeSodaMrpCaseStudyPage";
import AmritsarDelhiBusDelayCaseStudyPage from "../features/public/caseStudies/AmritsarDelhiBusDelayCaseStudyPage";
import FiitjeeCoachingFeeRefundCaseStudyPage from "../features/public/caseStudies/FiitjeeCoachingFeeRefundCaseStudyPage";
import FiitjeeChennai92ParentsCaseStudyPage from "../features/public/caseStudies/FiitjeeChennai92ParentsCaseStudyPage";
import AmazonIphoneSoapDeliveryCaseStudyPage from "../features/public/caseStudies/AmazonIphoneSoapDeliveryCaseStudyPage";
import PnbAuctionPropertyNoPossessionCaseStudyPage from "../features/public/caseStudies/PnbAuctionPropertyNoPossessionCaseStudyPage";
import SeniorCitizenGiftDeedMaintenanceCaseStudyPage from "../features/public/caseStudies/SeniorCitizenGiftDeedMaintenanceCaseStudyPage";
import GwaliorMemoryCardWarrantyCaseStudyPage from "../features/public/caseStudies/GwaliorMemoryCardWarrantyCaseStudyPage";
import DevchandDedhiaGiftDeedCaseStudyPage from "../features/public/caseStudies/DevchandDedhiaGiftDeedCaseStudyPage";
import HyderabadAmazonDelayedRefundCaseStudyPage from "../features/public/caseStudies/HyderabadAmazonDelayedRefundCaseStudyPage";
import KolkataDelayedFlatPossessionCaseStudyPage from "../features/public/caseStudies/KolkataDelayedFlatPossessionCaseStudyPage";
import WestBengalBungalowNoConstructionCaseStudyPage from "../features/public/caseStudies/WestBengalBungalowNoConstructionCaseStudyPage";
import RohtakCourierDelayedCanadaShipmentCaseStudyPage from "../features/public/caseStudies/RohtakCourierDelayedCanadaShipmentCaseStudyPage";
import GwaliorOlaElectricBatteryWarrantyCaseStudyPage from "../features/public/caseStudies/GwaliorOlaElectricBatteryWarrantyCaseStudyPage";
import PropertyTitleVerificationPage from "../features/public/legal/pages/PropertyTitleVerificationPage";
import WestBengalTenantEvictionPage from "../features/public/legal/pages/WestBengalTenantEvictionPage";
import Section175BnssPage from "../features/public/legal/pages/Section175BnssPage";
import ZeroFirEFirBnssPage from "../features/public/legal/pages/ZeroFirEFirBnssPage";
import QuashingFirSection528BnssPage from "../features/public/legal/pages/QuashingFirSection528BnssPage";
import OffenceClassificationBnssBnsPage from "../features/public/legal/pages/OffenceClassificationBnssBnsPage";
import CreditReportDebtCollectionUsPage from "../features/public/legal/pages/CreditReportDebtCollectionUsPage";
import ConsumerRightsIndexPage from "../features/public/legal/pages/ConsumerRightsIndexPage";
import DefectiveProductsLemonLawPage from "../features/public/legal/pages/DefectiveProductsLemonLawPage";
import UnauthorizedChargesBillingErrorsPage from "../features/public/legal/pages/UnauthorizedChargesBillingErrorsPage";
import RobocallsSpamTextsPage from "../features/public/legal/pages/RobocallsSpamTextsPage";
import TenantRightsSecurityDepositsPage from "../features/public/legal/pages/TenantRightsSecurityDepositsPage";
import BailApplicationAfterFIRPage from "../features/public/legal/pages/BailApplicationAfterFIRPage";
import AnticipatoryBailBnssPage from "../features/public/legal/pages/AnticipatoryBailBnssPage";
import TortsFreeChapter from "../features/student/learning/pages/TortsFreeChapter";
import { CriminalLawFreeLesson } from "../features/public/courses/components/CriminalLawEnrollment";
import { useEffect } from "react";

import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

// =========================================================
// ADMIN
// =========================================================

import Courses from "../features/admin/pages/Courses";
import Dashboard from "../features/admin/pages/Dashboard";
import HomepageCms from "../features/admin/pages/HomepageCms";

import ChapterManagement from "../features/admin/chapters/pages/ChapterManagement";

import ResourceManagement from "../features/admin/resources/pages/ResourceManagement";

import CourseBookManagement from "../features/admin/books/pages/CourseBookManagement";

import ExamManagement from "../features/admin/exams/pages/ExamManagement";

import PostManagement from "../features/admin/posts/pages/PostManagement";

// =========================================================
// LAW NOTES - ADMIN
// =========================================================

import LawNoteManagement from "../features/admin/law-notes/pages/LawNoteManagement";

// =========================================================
// AUTH
// =========================================================

import LoginPage from "../features/auth/pages/LoginPage";

// =========================================================
// PUBLIC SEO PAGES
// =========================================================

import AboutPage from "../features/public/about/pages/AboutPage";
import FounderPage from "../features/public/about/pages/FounderPage";
import RecognitionPage from "../features/public/about/pages/RecognitionPage";

import PublicCoursesPage from "../features/public/courses/pages/PublicCoursesPage";

import PublicCourseDetailsPage from "../features/public/courses/pages/PublicCourseDetailsPage";
import GuestCheckoutPage from "../features/public/courses/pages/GuestCheckoutPage";
import ClaimPurchasePage from "../features/public/courses/pages/ClaimPurchasePage";
import LiveOnlineClassesPage from "../features/public/courses/pages/LiveOnlineClassesPage";
import ConsumerCaseDraftingClassPage from "../features/public/courses/pages/ConsumerCaseDraftingClassPage";
import MootCourtArgumentClassPage from "../features/public/courses/pages/MootCourtArgumentClassPage";
import PracticalLegalDraftingClassPage from "../features/public/courses/pages/PracticalLegalDraftingClassPage";

import PropertyRegistrationPage from "../features/public/services/pages/PropertyRegistrationPage";
import FreeConsultationPage from "../features/public/services/pages/FreeConsultationPage";
import ConsumerProtectionPage from "../features/public/services/pages/ConsumerProtectionPage";
import LegalServiceDetailsPage from "../features/public/services/pages/LegalServiceDetailsPage";

import DisclaimerPage from "../features/public/legal/pages/DisclaimerPage";
import PrivacyPolicyPage from "../features/public/legal/pages/PrivacyPolicyPage";
import TermsPage from "../features/public/legal/pages/TermsPage";
import ConsumerRightsJudgmentsPage from "../features/public/legal/pages/ConsumerRightsJudgmentsPage";
import UnrecoveredOnlineFraudFundsPage from "../features/public/legal/pages/UnrecoveredOnlineFraudFundsPage";
import MoneyLostUpiFraudPage from "../features/public/legal/pages/MoneyLostUpiFraudPage";
import MortgagedPropertyFraudPage from "../features/public/legal/pages/MortgagedPropertyFraudPage";
import TechStartupCompliancePage from "../features/public/legal/pages/TechStartupCompliancePage";
import Section200CrpcSection223BnssPage from "../features/public/legal/pages/Section200CrpcSection223BnssPage";
import PoliceRefuseFIRPage from "../features/public/legal/pages/PoliceRefuseFIRPage";
import FrozenBankAccountPage from "../features/public/legal/pages/FrozenBankAccountPage";
import LegalRemediesIndexPage from "../features/public/legal/pages/LegalRemediesIndexPage";
import { CaseStudiesIndexPage } from "../features/home/components/LatestPosts";

// =========================================================
// PUBLIC LAW NOTES
// =========================================================

import LawNotesIndexPage from "../features/public/lawNotes/pages/LawNotesIndexPage";

import LawNoteDetailsPage from "../features/public/lawNotes/pages/LawNoteDetailsPage";

// =========================================================
// PUBLIC POSTS
// =========================================================

import PostsPage from "../features/public/posts/pages/PostsPage";

import PostDetailsPage from "../features/public/posts/pages/PostDetailsPage";

// =========================================================
// STUDENT
// =========================================================

import StudentDashboard from "../features/student/pages/StudentDashboard";

import MyCourses from "../features/student/courses/pages/MyCourses";

import CourseDetails from "../features/student/courses/pages/CourseDetails";

import ChapterLearning from "../features/student/learning/pages/ChapterLearning";

import MockTestPage from "../features/student/exams/pages/MockTestPage";

import FinalExamPage from "../features/student/exams/pages/FinalExamPage";
import CourseAssessmentPage from "../features/student/exams/pages/CourseAssessmentPage";

import StudentCertificatesPage from "../features/student/certificates/pages/StudentCertificatesPage";
import StudentProfilePage from "../features/student/profile/pages/StudentProfilePage";

// =========================================================
// LAYOUTS
// =========================================================

import AdminLayout from "../shared/layouts/AdminLayout";
import PublicLayout from "../shared/layouts/PublicLayout";
import StudentLayout from "../shared/layouts/StudentLayout";

// =========================================================
// ROUTER
// =========================================================

export default function AppRouter() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document
          .getElementById(hash === "#legal-updates" ? "legal-remedies" : hash.slice(1))
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      });

      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    return undefined;
  }, [pathname, hash]);

  return (
    <Routes>
      {/* =====================================================
          PUBLIC HOMEPAGE
      ====================================================== */}

      <Route
        path="/"
        element={<PublicLayout />}
      />

      {/* =====================================================
          ABOUT
      ====================================================== */}

      <Route
        path="/about"
        element={<AboutPage />}
      />

      <Route path="/search-my-cases" element={<SearchMyCasesPage />} />
      <Route path="/qa" element={<QAPage />} />
      <Route path="/case-studies" element={<CaseStudiesIndexPage />} />
      <Route path="/qa/:slug" element={<QAPage />} />
      <Route path="/case-studies/royal-enfield-interceptor-650-leh-breakdown" element={<RoyalEnfieldCaseStudyPage />} />
      <Route path="/case-studies/rohtak-courier-delayed-canada-shipment-58400" element={<RohtakCourierDelayedCanadaShipmentCaseStudyPage />} />
      <Route path="/case-studies/gwalior-ola-electric-scooter-battery-warranty" element={<GwaliorOlaElectricBatteryWarrantyCaseStudyPage />} />
      <Route path="/case-studies/makemytrip-oyo-goa-hotel-cancellation" element={<MakeMyTripOyoGoaCaseStudyPage />} />
      <Route path="/case-studies/railways-denied-confirmed-berths-compensation" element={<RailwaysDeniedConfirmedBerthsCaseStudyPage />} />
      <Route path="/case-studies/railway-washroom-water-shortage-shivamogga" element={<TrainWashroomWaterShortageCaseStudyPage />} />
      <Route path="/case-studies/bsnl-landline-non-functional-18-days-thrissur" element={<BsnlLandlineDeficiencyCaseStudyPage />} />
      <Route path="/case-studies/kashmir-flood-vehicle-insurance-claim-national-insurance" element={<KashmirFloodVehicleInsuranceCaseStudyPage />} />
      <Route path="/case-studies/country-club-no-refund-clause-ncdrc-90000-refund" element={<CountryClubNoRefundCaseStudyPage />} />
      <Route path="/case-studies/nidhi-devi-mishra-v-union-of-india-railway-barrier-compensation" element={<NidhiDeviMishraCaseStudyPage />} />
      <Route path="/case-studies/odisha-auto-fare-overcharge-platform-liability" element={<OdishaAutoFareOverchargeCaseStudyPage />} />
      <Route path="/case-studies/chandigarh-cafe-soda-over-mrp-consumer-case" element={<ChandigarhCafeSodaMrpCaseStudyPage />} />
      <Route path="/case-studies/amritsar-delhi-bus-delay-missed-canada-flight-compensation" element={<AmritsarDelhiBusDelayCaseStudyPage />} />
      <Route path="/case-studies/fiitjee-coaching-fee-refund-faculty-exit" element={<FiitjeeCoachingFeeRefundCaseStudyPage />} />
      <Route path="/case-studies/fiitjee-chennai-92-parents-92-lakh-refund" element={<FiitjeeChennai92ParentsCaseStudyPage />} />
      <Route path="/case-studies/amazon-iphone-15-soap-delivery-refund" element={<AmazonIphoneSoapDeliveryCaseStudyPage />} />
      <Route path="/case-studies/pnb-auction-property-no-possession-refund" element={<PnbAuctionPropertyNoPossessionCaseStudyPage />} />
      <Route path="/case-studies/karnataka-senior-citizen-gift-deed-cancellation" element={<SeniorCitizenGiftDeedMaintenanceCaseStudyPage />} />
      <Route path="/case-studies/gwalior-memory-card-five-year-warranty" element={<GwaliorMemoryCardWarrantyCaseStudyPage />} />
      <Route path="/case-studies/devchand-dedhia-father-gift-deed-revoked" element={<DevchandDedhiaGiftDeedCaseStudyPage />} />
      <Route path="/case-studies/hyderabad-amazon-delayed-refund-nine-months" element={<HyderabadAmazonDelayedRefundCaseStudyPage />} />
      <Route path="/case-studies/hyderabad-amazon-delayed-refund-nine-month" element={<HyderabadAmazonDelayedRefundCaseStudyPage />} />
      <Route path="/case-studies/kolkata-builder-delayed-flat-possession-refund" element={<KolkataDelayedFlatPossessionCaseStudyPage />} />
      <Route path="/case-studies/west-bengal-bungalow-no-construction-refund" element={<WestBengalBungalowNoConstructionCaseStudyPage />} />
      <Route path="/about/founder" element={<FounderPage />} />

      <Route path="/recognition" element={<RecognitionPage />} />

      {/* =====================================================
          PUBLIC LEGAL INFORMATION
      ====================================================== */}

      <Route
        path="/disclaimer"
        element={<DisclaimerPage />}
      />

      <Route
        path="/privacy-policy"
        element={<PrivacyPolicyPage />}
      />

      <Route
        path="/terms"
        element={<TermsPage />}
      />

      <Route
        path="/legal-remedies/important-judgement-on-consumer-rights"
        element={<ConsumerRightsJudgmentsPage />}
      />

      <Route
        path="/legal-remedies/next-steps-unrecovered-online-fraud-funds"
        element={<UnrecoveredOnlineFraudFundsPage />}
      />

      <Route
        path="/legal-remedies/bought-mortgaged-property-by-fraud"
        element={<MortgagedPropertyFraudPage />}
      />

      <Route
        path="/legal-remedies/tech-startup-regulatory-compliance-2026"
        element={<TechStartupCompliancePage />}
      />

      <Route
        path="/legal-remedies/section-200-crpc-section-223-bnss-private-complaint"
        element={<Section200CrpcSection223BnssPage />}
      />

      <Route
        path="/legal-remedies/remedies-when-police-refuse-to-register-fir"
        element={<PoliceRefuseFIRPage />}
      />

      <Route path="/legal-remedies/verify-property-title-avoid-fraud-before-buying-home" element={<PropertyTitleVerificationPage />} />
      <Route path="/legal-remedies/west-bengal-tenant-eviction-section-6" element={<WestBengalTenantEvictionPage />} />
      <Route path="/legal-remedies/section-156-3-crpc-section-175-3-bnss" element={<Section175BnssPage />} />
      <Route path="/legal-remedies/zero-fir-e-fir-section-173-bnss" element={<ZeroFirEFirBnssPage />} />
      <Route path="/legal-remedies/quashing-fir-section-528-bnss" element={<QuashingFirSection528BnssPage />} />
      <Route path="/legal-remedies/bailable-non-bailable-cognizable-non-cognizable-offences-bnss-bns" element={<OffenceClassificationBnssBnsPage />} />
      <Route path="/consumer-rights" element={<ConsumerRightsIndexPage />} />
      <Route path="/consumer-rights/credit-report-errors-debt-collection-fcra-fdcpa" element={<CreditReportDebtCollectionUsPage />} />
      <Route path="/consumer-rights/defective-products-lemon-laws-warranty-rights" element={<DefectiveProductsLemonLawPage />} />
      <Route path="/consumer-rights/unauthorized-charges-billing-errors-credit-card-chargebacks" element={<UnauthorizedChargesBillingErrorsPage />} />
      <Route path="/consumer-rights/robocalls-spam-texts-telemarketer-harassment" element={<RobocallsSpamTextsPage />} />
      <Route path="/consumer-rights/tenant-rights-security-deposits-eviction-protections" element={<TenantRightsSecurityDepositsPage />} />
      <Route path="/legal-remedies/bail-application-after-fir-bnss" element={<BailApplicationAfterFIRPage />} />
      <Route path="/legal-remedies/anticipatory-bail-section-482-bnss" element={<AnticipatoryBailBnssPage />} />
      <Route path="/legal-remedies/bank-account-frozen-what-to-do-bnss" element={<FrozenBankAccountPage />} />
      <Route path="/legal-remedies/money-lost-upi-fraud-report-recovery" element={<MoneyLostUpiFraudPage />} />

      {/* =====================================================
          PUBLIC SEO COURSE PAGES
      ====================================================== */}

      <Route path="/llb-courses" element={<Navigate to="/legal-study" replace />} />
      <Route path="/law-courses" element={<Navigate to="/legal-study" replace />} />
      <Route path="/legal-study" element={<PublicCoursesPage />} />

      <Route path="/courses/constitutional-law" element={<Navigate to="/legal-study" replace />} />

      <Route
        path="/courses/:courseSlug"
        element={
          <PublicCourseDetailsPage />
        }
      />

      <Route path="/checkout/:courseSlug" element={<GuestCheckoutPage />} />
      <Route path="/claim-purchase" element={<ClaimPurchasePage />} />

      <Route
        path="/live-online-classes"
        element={<LiveOnlineClassesPage />}
      />

      <Route path="/online-classes/draft-and-file-consumer-case" element={<ConsumerCaseDraftingClassPage />} />
      <Route path="/online-classes/how-to-argue-in-moot-court" element={<MootCourtArgumentClassPage />} />
      <Route path="/online-classes/practical-legal-drafting" element={<PracticalLegalDraftingClassPage />} />

      <Route
        path="/share/live-online-classes-card-v3"
        element={<LiveOnlineClassesPage />}
      />

      <Route
        path="/share/certificate-courses-card-v3"
        element={<PublicCoursesPage />}
      />

      {/* =====================================================
          PUBLIC LEGAL SERVICES
      ====================================================== */}

      <Route path="/services/litigation" element={<LitigationPage />} />
      <Route path="/services/property-registration" element={<PropertyRegistrationPage />} />
      <Route path="/services/free-consultation" element={<FreeConsultationPage />} />
      <Route path="/services/consumer-protection" element={<ConsumerProtectionPage />} />
      <Route
        path="/services/:serviceSlug"
        element={
          <LegalServiceDetailsPage />
        }
      />

      {/* =====================================================
          PUBLIC LAW NOTES
      ====================================================== */}

      <Route
        path="/law-notes"
        element={
          <LawNotesIndexPage />
        }
      />

      <Route
        path="/law-notes/:noteSlug"
        element={
          <LawNoteDetailsPage />
        }
      />

      {/* =====================================================
          PUBLIC POSTS
      ====================================================== */}

      <Route
        path="/indian-independence"
        element={<PostsPage independenceOnly />}
      />

      <Route
        path="/posts"
        element={
          <PostsPage />
        }
      />

      <Route
        path="/articles"
        element={
          <PostsPage />
        }
      />

      <Route
        path="/posts/:postSlug"
        element={
          <PostDetailsPage />
        }
      />

      {/* =====================================================
          LOGIN
      ====================================================== */}

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/signup"
        element={<LoginPage />}
      />

      {/* =====================================================
          STUDENT PORTAL
      ====================================================== */}

      <Route
        path="/student"
        element={<StudentLayout />}
      >
        <Route
          index
          element={<StudentDashboard />}
        />

        <Route
          path="courses"
          element={<Navigate to="/student/available-courses" replace />}
        />

        <Route path="free-preview/family-law-i" element={<TortsFreeChapter courseSlug="family-law-i" />} />
        <Route path="free-preview/media-law" element={<TortsFreeChapter courseSlug="media-law" />} />
        <Route path="free-preview/human-rights-law-and-practice" element={<TortsFreeChapter courseSlug="human-rights-law-and-practice" />} />
        <Route path="free-preview/indian-constitutional-law-i" element={<TortsFreeChapter courseSlug="indian-constitutional-law-i" />} />
        <Route path="free-preview/environmental-law" element={<TortsFreeChapter courseSlug="environmental-law" />} />
        <Route path="free-preview/general-principles-of-contract-and-specific-relief" element={<TortsFreeChapter courseSlug="general-principles-of-contract-and-specific-relief" />} />
        <Route path="free-preview/public-international-law" element={<TortsFreeChapter courseSlug="public-international-law" />} />
        <Route path="free-preview/code-of-civil-procedure-and-limitation" element={<TortsFreeChapter courseSlug="code-of-civil-procedure-and-limitation" />} />
        <Route path="free-preview/law-of-torts-mv-and-cp-laws" element={<TortsFreeChapter />} />
        <Route path="free-preview/criminal-law-i-transitioning-from-ipc-to-bns" element={<CriminalLawFreeLesson />} />

        <Route
          path="available-courses"
          element={<MyCourses view="available" />}
        />

        <Route
          path="enrolled-courses"
          element={<MyCourses view="enrolled" />}
        />

        <Route
          path="courses/:courseId"
          element={<CourseDetails />}
        />

        <Route
          path="learn/:courseId/:chapterId"
          element={<ChapterLearning />}
        />

        <Route
          path="mock-test/torts/:testNumber"
          element={<MockTestPage />}
        />

        <Route
          path="final-exam/torts"
          element={<FinalExamPage />}
        />

        <Route
          path="courses/:courseId/mock-tests/:testNumber"
          element={<CourseAssessmentPage examType="mock" />}
        />

        <Route
          path="courses/:courseId/final-exam"
          element={<CourseAssessmentPage examType="final" />}
        />

        <Route
          path="certification"
          element={<StudentCertificatesPage />}
        />

        <Route
          path="certificates"
          element={
            <Navigate
              to="/student/certification"
              replace
            />
          }
        />

        <Route
          path="downloads"
          element={
            <h2>
              Downloads
            </h2>
          }
        />

        <Route
          path="notifications"
          element={
            <h2>
              Notifications
            </h2>
          }
        />

        <Route
          path="profile"
          element={<StudentProfilePage />}
        />
      </Route>

      {/* =====================================================
          ADMIN PORTAL
      ====================================================== */}

      <Route
        path="/admin"
        element={<AdminLayout />}
      >
        <Route
          index
          element={<Dashboard />}
        />

        <Route
          path="homepage"
          element={<HomepageCms />}
        />

        {/* =================================================
            CONTENT MANAGER - POSTS
        ================================================== */}

        <Route
          path="posts"
          element={<PostManagement />}
        />

        {/* =================================================
            COURSES
        ================================================== */}

        <Route
          path="courses"
          element={<Courses />}
        />

        <Route
          path="chapters"
          element={<ChapterManagement />}
        />

        {/* =================================================
            LAW NOTES
        ================================================== */}

        <Route
          path="law-notes"
          element={<LawNoteManagement />}
        />

        {/* =================================================
            RESOURCES / BOOKS
        ================================================== */}

        <Route
          path="resources"
          element={<ResourceManagement />}
        />

        <Route
          path="books"
          element={<CourseBookManagement />}
        />

        {/* =================================================
            EXAMINATION
        ================================================== */}

        <Route
          path="exams"
          element={<ExamManagement />}
        />

        <Route
          path="exams/torts/mock/:testNumber"
          element={<MockTestPage />}
        />

        <Route
          path="exams/torts/final"
          element={<FinalExamPage />}
        />
      </Route>

      {/* =====================================================
          404
      ====================================================== */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />
    </Routes>
  );
}
