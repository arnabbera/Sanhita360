import { createCourseModel } from "../models/CourseModel";
import courseRepository from "../repositories/CourseRepository";
import { seededCourses } from "../database/seedCourses";
import { generalPrinciplesOfContractCourse } from "../data/courses/generalPrinciplesOfContract";
import { criminalLawICourse, criminalLawIChapters } from "../data/courses/criminalLawI";
import { criminalLawIOverview } from "../data/courses/criminalLawI/overview";
import { lawOfTortsCurriculum } from "../data/courses/lawOfTortsOverview";
import { bnssCourse, bnssChapters } from "../data/courses/bnss";
import { publicInternationalLawCourse } from "../data/courses/publicInternationalLaw";
import { environmentalLawCourse } from "../data/courses/environmentalLaw";
import { humanRightsLawAndPracticeCourse } from "../data/courses/humanRightsLawAndPractice";
import { mediaLawCourse } from "../data/courses/mediaLaw";

const bundledCourses = [
  generalPrinciplesOfContractCourse,
  criminalLawICourse,
  publicInternationalLawCourse,
  environmentalLawCourse,
  humanRightsLawAndPracticeCourse,
  mediaLawCourse,
  bnssCourse,
  ...seededCourses.filter((course) => course.slug === "constitutional-law"),
];

// Published LL.B. course counts may outgrow older Firestore course records.
// Firestore's legacy course documents can still contain `0` because chapters
// were added after the course record was created. Keep the public catalogue,
// course details and enrollment cards aligned with the published curriculum.
const publishedChapterTotals = {
  "general-principles-of-contract": 8,
  "code-of-civil-procedure-and-limitation": 8,
  "family-law-i": 8,
  "indian-constitutional-law-i": 8,
  "law-of-torts-mv-and-cp-laws": lawOfTortsCurriculum.length,
  "criminal-law-i": criminalLawIChapters.length,
  "criminal-law-i-transitioning-from-ipc-to-bns": criminalLawIChapters.length,
  "public-international-law": 8,
  "environmental-law": 8,
  "human-rights-law-and-practice": 8,
  "media-law": 8,
  [bnssCourse.slug]: bnssChapters.length,
};

const withPublishedChapterTotal = (course) => {
  if (!course) return course;

  const courseKey = course.slug || course.id;
  const publishedTotal = publishedChapterTotals[courseKey];
  const courseSeoOverrides = {
    "constitutional-law": {
      title: "Indian Constitutional Law Notes & Cases | LL.B Course",
      description: "Prepare for LL.B Constitutional Law with clear notes on fundamental rights, Article 14, Article 19, Article 21, DPSP, writs, federalism and landmark constitutional cases.",
      focusKeyword: "Indian constitutional law notes for LLB",
      secondaryKeywords: ["Indian Constitution notes for LL.B", "fundamental rights Articles 12 to 35", "Article 14 19 and 21 notes", "Directive Principles of State Policy notes", "constitutional writs and remedies", "landmark Supreme Court constitutional cases", "Indian federalism and separation of powers"],
    },
  };
  const selectedCourseSeo = courseSeoOverrides[courseKey];
  const courseSeoOverride = selectedCourseSeo
    ? { seo: { ...course.seo, ...selectedCourseSeo, canonicalUrl: `/courses/${courseKey}`, robots: { index: true, follow: true } } }
    : {};

  if (!publishedTotal) return { ...course, ...courseSeoOverride };

  return {
    ...course,
    ...courseSeoOverride,
    ...(courseKey === "law-of-torts-mv-and-cp-laws"
      ? { curriculum: lawOfTortsCurriculum }
      : {}),
    ...(["criminal-law-i", "criminal-law-i-transitioning-from-ipc-to-bns"].includes(courseKey)
      ? {
          shortDescription: criminalLawIOverview.shortDescription,
          description: criminalLawIOverview.description,
          learningOutcomes: criminalLawIOverview.learningOutcomes,
          studyApproach: criminalLawIOverview.studyApproach,
          curriculum: criminalLawIChapters.map(({ id, title }) => ({ id, title })),
          seo: {
            ...course.seo,
            title: "IPC to BNS Notes & Criminal Law Course",
            description: criminalLawIOverview.seoDescription,
            ogTitle: "IPC to BNS Notes & Criminal Law Course",
            ogDescription: criminalLawIOverview.seoDescription,
          },
        }
      : {}),
    totals: {
      ...(course.totals || {}),
      chapters: publishedTotal,
    },
  };
};

const mergeCourses = (courses = []) => {
  const courseMap = new Map(
    bundledCourses.map((course) => [course.id, course]),
  );

  for (const course of courses || []) {
    if (course?.id) courseMap.set(course.id, course);
  }

  return [...courseMap.values()].map(withPublishedChapterTotal).sort(
    (first, second) =>
      Number(first.order || 0) - Number(second.order || 0) ||
      String(first.title || "").localeCompare(String(second.title || "")),
  );
};

const normalizeSlug = (value = "") =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const courseSlugAliases = {
  "criminal-law-i": "criminal-law-i-transitioning-from-ipc-to-bns",
  "law-of-torts": "law-of-torts-mv-and-cp-laws",
};

export const getPublishedCourses = async (options = {}) => {
  const storedCourses = await courseRepository.getPublishedCourses(options);
  const pageSize = Math.max(1, Number(options.pageSize || 20));
  let courses = mergeCourses(storedCourses);

  // Apply the same thumbnail pairing to catalogue cards as to course detail pages.
  const thumbnailPairs = [
    ["constitutional-law", "indian-constitutional-law-i"],
  ];

  const thumbnailSources = await Promise.all(
    thumbnailPairs.map(async ([targetSlug, sourceSlug]) => {
      const sourceCourse = await courseRepository.getBySlug(sourceSlug);
      const image =
        sourceCourse?.thumbnailUrl ||
        sourceCourse?.desktopImageUrl ||
        sourceCourse?.imageUrl ||
        sourceCourse?.media?.thumbnailUrl ||
        sourceCourse?.media?.desktopImageUrl ||
        sourceCourse?.media?.imageUrl ||
        "";
      return [targetSlug, sourceCourse, image];
    }),
  );

  for (const [targetSlug, sourceCourse, image] of thumbnailSources) {
    if (!sourceCourse || !image) continue;
    courses = courses.map((course) => {
      if (course.slug !== targetSlug) return course;
      return {
        ...course,
        thumbnailUrl: sourceCourse.thumbnailUrl || image,
        desktopImageUrl: sourceCourse.desktopImageUrl || image,
        imageUrl: sourceCourse.imageUrl || image,
        media: { ...(course.media || {}), ...(sourceCourse.media || {}) },
        seo: {
          ...(course.seo || {}),
          ogImageUrl: sourceCourse.seo?.ogImageUrl || image,
        },
      };
    });
  }

  // Force the uploaded Human Rights thumbnail into catalogue data as well.
  // Firestore course records can override bundled course metadata in mergeCourses().
  const localThumbnailByCourse = {
    "human-rights-law-and-practice": "/images/courses/Human-Rights-Law.jpeg",
    "media-law": "/images/courses/Media-Law.jpeg",
  };
  courses = courses.map((course) => {
    const thumbnail = localThumbnailByCourse[course.slug];
    return thumbnail
      ? {
          ...course,
          thumbnailUrl: thumbnail,
          desktopImageUrl: thumbnail,
          imageUrl: thumbnail,
          media: {
            ...(course.media || {}),
            thumbnailUrl: thumbnail,
            desktopImageUrl: thumbnail,
            imageUrl: thumbnail,
          },
          seo: {
            ...(course.seo || {}),
            ogImageUrl: thumbnail,
          },
        }
      : course;
  });

  return courses
    .filter((course) => course.slug !== "law-of-torts")
    .filter((course) => course.status === "published" && course.deleted !== true)
    .filter((course) =>
      options.featured === null || options.featured === undefined
        ? true
        : Boolean(course.featured) === Boolean(options.featured),
    )
    .filter((course) =>
      options.courseType ? course.courseType === options.courseType : true,
    )
    .filter((course) =>
      options.accessType ? course.accessType === options.accessType : true,
    )
    .slice(0, pageSize);
};

export const getFeaturedCourses = async (pageSize = 6) =>
  getPublishedCourses({ featured: true, pageSize });

export const getCourseById = async (courseId) => {
  if (!courseId) {
    throw new Error("Course ID is required.");
  }

  const storedCourse = await courseRepository.getById(courseId);

  return withPublishedChapterTotal(
    storedCourse || bundledCourses.find((course) => course.id === courseId) || null,
  );
};

export const getCourseBySlug = async (slug) => {
  if (!slug) {
    return null;
  }

  const normalizedSlug = normalizeSlug(slug);
  const resolvedSlug = courseSlugAliases[normalizedSlug] || normalizedSlug;
  const storedCourse = await courseRepository.getBySlug(resolvedSlug);
  let course =
    storedCourse || bundledCourses.find((item) => item.slug === resolvedSlug) || null;

  // Use the course thumbnail already stored in public/images/courses.
  const localThumbnailByCourse = {
    "human-rights-law-and-practice": "/images/courses/Human-Rights-Law.jpeg",
    "media-law": "/images/courses/Media-Law.jpeg",
  };
  const localThumbnail = localThumbnailByCourse[resolvedSlug];

  if (course && localThumbnail) {
    course = {
      ...course,
      thumbnailUrl: localThumbnail,
      desktopImageUrl: localThumbnail,
      imageUrl: localThumbnail,
      media: {
        ...(course.media || {}),
        thumbnailUrl: localThumbnail,
        desktopImageUrl: localThumbnail,
        imageUrl: localThumbnail,
      },
      seo: {
        ...(course.seo || {}),
        ogImageUrl: localThumbnail,
      },
    };
  }

  // Reuse the established thumbnails on related standalone course pages.
  const thumbnailSourceByCourse = {
    "constitutional-law": "indian-constitutional-law-i",
  };
  const thumbnailSourceSlug = thumbnailSourceByCourse[resolvedSlug];

  if (course && thumbnailSourceSlug) {
    const referenceCourse = await courseRepository.getBySlug(thumbnailSourceSlug);
    if (referenceCourse) {
      const referenceImage =
        referenceCourse.thumbnailUrl ||
        referenceCourse.desktopImageUrl ||
        referenceCourse.imageUrl ||
        referenceCourse.media?.thumbnailUrl ||
        referenceCourse.media?.desktopImageUrl ||
        referenceCourse.media?.imageUrl ||
        "";
      if (referenceImage) {
        course = {
          ...course,
          thumbnailUrl: referenceCourse.thumbnailUrl || referenceImage,
          desktopImageUrl: referenceCourse.desktopImageUrl || referenceImage,
          imageUrl: referenceCourse.imageUrl || referenceImage,
          media: { ...(course.media || {}), ...(referenceCourse.media || {}) },
          seo: {
            ...(course.seo || {}),
            ogImageUrl: referenceCourse.seo?.ogImageUrl || referenceImage,
          },
        };
      }
    }
  }

  return withPublishedChapterTotal(course);
};

export const getAllCourses = async () =>
  mergeCourses(await courseRepository.getAll());

export const createCourse = async (
  courseData,
  createdBy = "system",
) => {
  if (!courseData?.title?.trim()) {
    throw new Error("Course title is required.");
  }

  const slug = normalizeSlug(
    courseData.slug || courseData.title,
  );

  if (!slug) {
    throw new Error("A valid course slug is required.");
  }

  const existingCourse =
    await courseRepository.getBySlug(slug);

  if (existingCourse) {
    throw new Error(
      "A course with this slug already exists.",
    );
  }

  const documentId =
    courseData.id || slug;

  const courseModel = createCourseModel({
    ...courseData,
    id: documentId,
    slug,
    createdBy,
    updatedBy: createdBy,
  });

  return courseRepository.create(
    documentId,
    courseModel,
  );
};

export const updateCourse = async (
  courseId,
  courseData,
  updatedBy = "system",
) => {
  if (!courseId) {
    throw new Error("Course ID is required.");
  }

  const storedCourse =
    await courseRepository.getById(courseId);

  const existingCourse =
    storedCourse ||
    bundledCourses.find(
      (course) => course.id === courseId,
    );

  if (!existingCourse) {
    throw new Error("Course not found.");
  }

  const slug = normalizeSlug(
    courseData.slug ||
      courseData.title ||
      existingCourse.slug,
  );

  const courseWithSameSlug =
    await courseRepository.getBySlug(slug);

  if (
    courseWithSameSlug &&
    courseWithSameSlug.id !== courseId
  ) {
    throw new Error(
      "Another course already uses this slug.",
    );
  }

  if (!storedCourse) {
    const persistedDraft = createCourseModel({
      ...courseData,
      id: courseId,
      slug,
      totalSemesters:
        courseData.totalSemesters ??
        existingCourse.totals?.semesters ??
        0,
      totalSubjects:
        courseData.totalSubjects ??
        existingCourse.totals?.subjects ??
        0,
      totalChapters:
        courseData.totalChapters ??
        existingCourse.totals?.chapters ??
        0,
      status: "draft",
      createdBy:
        existingCourse.createdBy || updatedBy,
      updatedBy,
      version:
        Number(existingCourse.version || 1) + 1,
    });

    return courseRepository.create(
      courseId,
      persistedDraft,
    );
  }

  return courseRepository.update(courseId, {
    ...courseData,
    slug,
    updatedBy,
    version:
      Number(existingCourse.version || 1) + 1,
  });
};

export const publishCourse = async (courseId) => {
  const storedCourse =
    await courseRepository.getById(courseId);

  if (!storedCourse) {
    const bundledCourse = bundledCourses.find(
      (course) => course.id === courseId,
    );

    if (bundledCourse) {
      throw new Error(
        "Edit and save this draft course before final approval.",
      );
    }

    throw new Error("Course not found.");
  }

  return courseRepository.publish(courseId);
};

export const archiveCourse = async (courseId) =>
  courseRepository.archive(courseId);

export const setCourseFeatured = async (
  courseId,
  featured,
) =>
  courseRepository.setFeatured(
    courseId,
    Boolean(featured),
  );

export const deleteCourse = async (
  courseId,
  deletedBy = "system",
) =>
  courseRepository.softDelete(
    courseId,
    deletedBy,
  );

export const restoreCourse = async (
  courseId,
  updatedBy = "system",
) =>
  courseRepository.restore(
    courseId,
    updatedBy,
  );

export default {
  getPublishedCourses,
  getFeaturedCourses,
  getCourseById,
  getCourseBySlug,
  getAllCourses,
  createCourse,
  updateCourse,
  publishCourse,
  archiveCourse,
  setCourseFeatured,
  deleteCourse,
  restoreCourse,
};
