/**
 * Analytics utility for tracking user interactions
 * Supports Google Analytics 4 and custom event tracking
 */

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string | Date,
      config?: Record<string, any>
    ) => void;
    dataLayer?: any[];
  }
}

/**
 * Track a custom event
 */
export const trackEvent = (
  eventName: string,
  params?: Record<string, any>
) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, params);
  }
  
  // Analytics events are sent to GA4, no console logging needed
};

/**
 * Track page view
 */
export const trackPageView = (url: string, title?: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", "G-8XWVY2DTT9", {
      page_path: url,
      page_title: title,
    });
  }
};

/**
 * Track course page view
 */
export const trackCourseView = (courseSlug: string, courseName: string) => {
  trackEvent("course_view", {
    course_slug: courseSlug,
    course_name: courseName,
    event_category: "Courses",
    event_label: courseName,
  });
};

/**
 * Track chatbot interaction
 */
export const trackChatbotInteraction = (action: string, details?: string) => {
  trackEvent("chatbot_interaction", {
    action,
    details,
    event_category: "Chatbot",
  });
};

/**
 * Track form submission
 */
export const trackFormSubmission = (formType: string, success: boolean) => {
  trackEvent("form_submission", {
    form_type: formType,
    success,
    event_category: "Forms",
  });
};

/**
 * Track button click
 */
export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent("button_click", {
    button_name: buttonName,
    location,
    event_category: "Engagement",
  });
};

/**
 * Track scroll depth
 */
export const trackScrollDepth = (depth: number) => {
  // Only track milestones (25%, 50%, 75%, 100%)
  const milestones = [25, 50, 75, 100];
  if (milestones.includes(depth)) {
    trackEvent("scroll_depth", {
      depth,
      event_category: "Engagement",
    });
  }
};

/**
 * Track external link click
 */
export const trackExternalLink = (url: string, linkText?: string) => {
  trackEvent("external_link_click", {
    url,
    link_text: linkText,
    event_category: "Outbound",
  });
};

/**
 * Track demo booking
 */
export const trackDemoBooking = (source?: string) => {
  trackEvent("demo_booking", {
    source,
    event_category: "Conversion",
    event_label: "Demo Booking",
  });
};

/**
 * Track course inquiry
 */
export const trackCourseInquiry = (courseSlug: string) => {
  trackEvent("course_inquiry", {
    course_slug: courseSlug,
    event_category: "Conversion",
    event_label: "Course Inquiry",
  });
};

