import { Camera, Check } from "lucide-react";

export function CandidatePhone() {
  return (
    <div className="phone" role="img" aria-label="The candidate form on a phone">
      <div className="phone-top"><span>Step 2 of 6</span><b><Check size={13} strokeWidth={3} />Saved</b></div>
      <div className="phone-progress"><i /></div>
      <p>Your PAN card</p>
      <small>PAN number</small>
      <span className="phone-input">ABCDE1234F</span>
      <span className="phone-upload"><Camera size={20} />Photo of the front</span>
      <span className="phone-button">Save and continue</span>
    </div>
  );
}
