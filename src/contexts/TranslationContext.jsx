import React, { createContext, useContext, useCallback } from 'react';

const TranslationContext = createContext(null);

const messages = {
    // Navigation
    home: "Home",
    emergency: "Emergency Assist",
    services: "Services",
    coverage: "Coverage Map",
    first_aid: "First Aid Info",
    about: "About Us",
    contact: "Contact",
    login: "Sign In",
    signup: "Sign Up",
    logout: "Sign Out",
    dashboard: "Dashboard",
    doctor_dashboard: "Doctor Portal",
    admin_dashboard: "Admin Portal",
    
    // Homepage Hero
    hero_title: "Rapid Emergency Response at Your Fingertips",
    hero_subtitle: "Emergencycare360 connects you to nearby ambulances, responders, and doctors in real-time during critical situations.",
    request_help: "Request Emergency Help",
    talk_to_doctor: "Consult a Doctor",
    
    // Homepage Actions
    call_emergency_line: "Call emergency line",
    speak_with_team: "Speak directly with our response team",
    get_help_now: "Get Help Now",
    submit_details: "Submit your emergency details online",
    find_facility: "Find nearest facility",
    locate_center: "Locate the closest emergency center",
    
    // Emergency request form
    emergency_form_title: "Request Emergency Help",
    emergency_form_subtitle: "If this is life-threatening, please ensure you fill this form accurately.",
    emergency_type: "Emergency Type *",
    priority_level: "Priority Level *",
    location_address: "Location / Address *",
    phone_number: "Contact Phone Number *",
    symptoms: "Describe Symptoms / Situation",
    symptoms_placeholder: "Provide details about the emergency: symptoms, injuries, what happened...",
    submit_request: "SUBMIT EMERGENCY REQUEST",
    submitting_request: "Submitting Request...",
    gps_detected: "GPS Location captured",
    gps_pending: "GPS Location pending",
};

export const TranslationProvider = ({ children }) => {
  const t = useCallback((key) => messages[key] || key, []);
  return (
    <TranslationContext.Provider value={{ language: 'en', t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
