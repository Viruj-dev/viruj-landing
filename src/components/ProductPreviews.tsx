"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { CalendarDays, Check, ChevronRight, Clock3, Search } from "lucide-react";

const appointmentSteps = ["Find care", "Choose a time", "Track request"];
const specialties = ["General medicine", "Dermatology"];
const appointmentTimes = ["10:00 AM", "11:30 AM"];

export function WebAppointmentPreview() {
  const nextButton = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState(0);
  const [specialty, setSpecialty] = useState(specialties[0]);
  const [time, setTime] = useState(appointmentTimes[0]);

  function advance() {
    if (step === 2) {
      setSpecialty(specialties[0]);
      setTime(appointmentTimes[0]);
    }
    setStep((step + 1) % appointmentSteps.length);
  }

  return (
    <div className="guide-window preview-demo">
      <div className="guide-window-bar">
        <span>app.virujhealth.com</span>
        <span>Interactive demo</span>
      </div>
      <div className="preview-demo-body">
        <ol className="preview-steps" aria-label="Appointment progress">
          {appointmentSteps.map((label, index) => (
            <li
              key={label}
              aria-current={index === step ? "step" : undefined}
              data-complete={index < step}
            >
              <span className="preview-step-marker" aria-hidden="true">
                {index < step ? <Check size={14} /> : index + 1}
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ol>

        <div className="preview-step-content">
          {step === 0 && (
            <fieldset key="specialty" className="preview-options preview-enter">
              <legend>Choose a specialty</legend>
              {specialties.map((option) => (
                <label key={option}>
                  <Search size={16} aria-hidden="true" />
                  <span>{option}</span>
                  <input type="radio" name="demo-specialty" value={option}
                    checked={specialty === option} onChange={() => setSpecialty(option)} />
                </label>
              ))}
            </fieldset>
          )}
          {step === 1 && (
            <fieldset key="time" className="preview-options preview-enter">
              <legend>Choose a sample time</legend>
              {appointmentTimes.map((option) => (
                <label key={option}>
                  <CalendarDays size={16} aria-hidden="true" />
                  <span>{option}</span>
                  <input type="radio" name="demo-time" value={option}
                    checked={time === option} onChange={() => setTime(option)} />
                </label>
              ))}
            </fieldset>
          )}
          {step === 2 && (
            <div key="request" className="preview-confirmation preview-enter">
              <Clock3 size={20} aria-hidden="true" />
              <div>
                <strong>Awaiting practice review</strong>
                <p>{specialty} · {time}</p>
              </div>
            </div>
          )}
        </div>

        <div className="preview-actions">
          {step === 1 && (
            <button type="button" className="preview-button" onClick={() => {
              setStep(0);
              nextButton.current?.focus();
            }}>
              Back
            </button>
          )}
          <button type="button" className="preview-button preview-button-primary" ref={nextButton} onClick={advance}>
            {["Next", "Send sample request", "Restart demo"][step]}
          </button>
        </div>
        <p className="preview-sr-only" role="status">
          {step === 2 ? `Sample request for ${specialty} at ${time} is awaiting review.` : appointmentSteps[step]}
        </p>
      </div>
    </div>
  );
}

const sampleVisits = [
  { specialty: "General medicine", time: "10:00 AM" },
  { specialty: "Dermatology", time: "11:30 AM" },
];

export function ErpWorkspacePreview() {
  const [showWorkspace, setShowWorkspace] = useState(false);
  const [activeVisit, setActiveVisit] = useState(0);
  const [confirmedVisits, setConfirmedVisits] = useState(() => sampleVisits.map(() => false));
  const isConfirmed = confirmedVisits[activeVisit];
  const visit = sampleVisits[activeVisit];

  function toggleConfirmation() {
    setConfirmedVisits((current) => current.map((confirmed, index) =>
      index === activeVisit ? !confirmed : confirmed,
    ));
  }

  return (
    <div className="guide-window preview-demo">
      <div className="guide-window-bar">
        <span>Viruj ERP</span>
        <span>Sample workspace</span>
      </div>
      <div className="preview-switch" role="group" aria-label="ERP preview">
        <button type="button" aria-pressed={!showWorkspace} onClick={() => setShowWorkspace(false)}>
          Appointment queue
        </button>
        <button type="button" aria-pressed={showWorkspace} onClick={() => setShowWorkspace(true)}>
          Workspace screenshot
        </button>
      </div>
      {showWorkspace ? (
        <Image
          key="workspace"
          className="preview-enter"
          src="/screens/erp-production.jpg"
          alt="Viruj ERP hospital dashboard showing workspace navigation and marketplace tools"
          width={1093}
          height={930}
          sizes="(max-width: 760px) 90vw, 620px"
        />
      ) : (
        <div key="queue" className="preview-demo-body preview-queue preview-enter">
          <div className="preview-queue-header">
            <h3>Visit requests</h3>
            <span>{confirmedVisits.filter((confirmed) => !confirmed).length} pending</span>
          </div>
          <div className="preview-queue-list" role="group" aria-label="Sample visit requests">
            {sampleVisits.map(({ specialty, time }, index) => (
              <button key={specialty} type="button" aria-pressed={activeVisit === index}
                onClick={() => setActiveVisit(index)}>
                <span className="preview-visit">
                  <strong>{specialty}</strong>
                  <span>{time}</span>
                </span>
                <span className="preview-queue-status" data-confirmed={confirmedVisits[index]}>
                  {confirmedVisits[index] && <Check size={13} aria-hidden="true" />}
                  {confirmedVisits[index] ? "Confirmed" : "Pending"}
                </span>
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="preview-actions">
            <button type="button" className="preview-button preview-button-primary" onClick={toggleConfirmation}>
              {isConfirmed ? "Undo confirmation" : "Confirm sample visit"}
            </button>
          </div>
          <p className="preview-sr-only" role="status">
            {visit.specialty} at {visit.time}. {isConfirmed ? "Confirmed." : "Pending review."}
          </p>
        </div>
      )}
    </div>
  );
}
