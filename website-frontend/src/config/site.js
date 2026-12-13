/**
 * FILE: site.js
 * PATH: website-frontend/src/config/site.js
 * PROJECT: ProJenius
 * PURPOSE: Centralized brand, contact, and navigation configuration.
 */

export const siteConfig = {
  companyName: "ProJenius",
  fullCompanyName: "ProJenius Innovation Technology Private Limited",
  tagline: "Practical Technology Education",
  phone: "+91 89254 50473",
  email: "teamprojenius@gmail.com",
  location: "Madurai, Tamil Nadu 625003",
  locationUrl: "https://maps.app.goo.gl/o4vV94YG8qt6AdMi9?g_st=ac",
  workingHours: "Mon - Sat, 10:00 AM - 7:00 PM",
  whatsappText:
    "Hello ProJenius team, I would like to learn more about your courses, kits, and workshops.",
};

export const wphone = "918925450473";

export const whatsappUrl = `https://wa.me/${wphone}?text=${encodeURIComponent(
  siteConfig.whatsappText
)}`;

export const buildWhatsAppMessage = (details = {}) => {
  const lines = [
    "Hello ProJenius team, I would like to enquire about your programs.",
    details.enquiryType && `Enquiry Type: ${details.enquiryType}`,
    details.name && `Name: ${details.name}`,
    details.parentName && `Parent Name: ${details.parentName}`,
    details.childName && `Student Name: ${details.childName}`,
    details.childAge && `Age / Grade: ${details.childAge}`,
    details.organization && `Institution / Organization: ${details.organization}`,
    details.phone && `Phone: ${details.phone}`,
    details.email && `Email: ${details.email}`,
    details.course && `Interested Course / Kit: ${details.course}`,
    details.message && `Message: ${details.message}`,
  ].filter(Boolean);

  return `https://wa.me/${wphone}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
};
