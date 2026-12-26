"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { Modal } from "@/components/ui/Modal";
import { contactEmail } from "@/lib/site";

// Shown only to people who open an invitation link, for example
// /?utm_source=visitor-test&utm_campaign=owner. Everyone else sees nothing and
// is never recorded. UTM names let Plerdy filter recordings by audience.
const audiences = {
    owner: {
        task: "Imagine your business needs online booking or a better record of payments. Look around and decide if you would contact me.",
        question: "Would you ask me to build something for your business? Why, or why not?",
    },
    recruiter: {
        task: "Imagine you are choosing people to interview for a software job. Find out what I have done at work and decide if you would pass me on.",
        question: "What would you tell the hiring manager about me?",
    },
    developer: {
        task: "Imagine I would join your team. Pick something I claim and check if it holds up.",
        question: "What did you check, and did it hold up?",
    },
};

type Audience = keyof typeof audiences;
type Stage = "invited" | "looking" | "recording" | "closed";

const storageKey = "visitor-test";
const listeners = new Set<() => void>();
let unsaved: string | null = null;

const plerdyHash = process.env.NEXT_PUBLIC_PLERDY_SITE_HASH;
const plerdySuid = Number(process.env.NEXT_PUBLIC_PLERDY_SUID);
const canRecord = Boolean(plerdyHash && plerdySuid);

function isAudience(value: string | null | undefined): value is Audience {
    return value != null && Object.hasOwn(audiences, value);
}

function readVisit(): string | null {
    let saved = unsaved;
    try { saved = sessionStorage.getItem(storageKey) ?? unsaved; } catch { /* Storage is blocked: keep the visit in memory. */ }
    const params = new URLSearchParams(location.search);
    const invited = params.get("utm_source") === "visitor-test" ? params.get("utm_campaign") : null;
    if (isAudience(invited) && saved?.split(":")[0] !== invited) return `${invited}:invited`;
    return saved;
}

function saveVisit(audience: Audience, stage: Stage) {
    unsaved = `${audience}:${stage}`;
    try { sessionStorage.setItem(storageKey, unsaved); } catch { /* Kept in memory above. */ }
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

function startPlerdy() {
    if (document.querySelector("script[data-plerdy]")) return;
    Object.assign(window, { _protocol: "https://", _site_hash_code: plerdyHash, _suid: plerdySuid });
    const script = document.createElement("script");
    script.async = true;
    script.dataset.plerdy = "";
    script.src = "https://a.plerdy.com/public/js/click/main.js?v=" + Math.random();
    document.head.append(script);
}

export function VisitorTest() {
    const visit = useSyncExternalStore(subscribe, readVisit, () => null);
    const [audience, stage] = (visit?.split(":") ?? []) as [Audience?, Stage?];
    const [answering, setAnswering] = useState(false);
    const [status, setStatus] = useState("");
    const recording = stage === "recording";

    useEffect(() => {
        if (recording && canRecord) startPlerdy();
    }, [recording]);

    if (!isAudience(audience) || !stage || stage === "closed") return null;
    const { task, question } = audiences[audience];
    const questions = [
        "Before you scrolled, what did you think I do?",
        "What have I done in my jobs? Write what you remember without looking back.",
        question,
        "Which words or parts were confusing or boring?",
        "What would make you more likely to contact me?",
    ];

    function stop() {
        saveVisit(audience as Audience, "closed");
        // A loaded recorder can only be removed with the page.
        if (recording) location.reload();
    }

    async function send(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const answers = new FormData(event.currentTarget);
        const text = [
            `Website test: ${audience}, screen ${window.innerWidth} px wide`,
            ...questions.map((q, i) => `${i + 1}. ${q}\n${String(answers.get(`q${i}`) ?? "").trim() || "(no answer)"}`),
        ].join("\n\n");
        const method = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
        if (method === "email") {
            location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`Website test: ${audience}`)}&body=${encodeURIComponent(text)}`;
            setStatus("Your email app should open with the answers filled in. If it doesn’t, copy them instead.");
            return;
        }
        try {
            await navigator.clipboard.writeText(text);
            setStatus("Copied. Paste the answers into our chat.");
        } catch {
            setStatus("Your browser blocked copying. Send the answers by email instead.");
        }
    }

    return (
        <>
            <aside className="visitor-test" aria-label="Website test">
                {stage === "invited" ? (
                    <>
                        <p className="font-bold">Thanks for testing my website.</p>
                        <p className="mt-1">Look at this first screen for five seconds before you scroll. Then: {task}</p>
                        {canRecord && (
                            <p className="mt-2">
                                May I record where you click and scroll on this visit? It shows me which parts are
                                confusing. The recording is kept in Plerdy for one month.
                            </p>
                        )}
                        <div className="mt-3 flex flex-wrap gap-2">
                            {canRecord && (
                                <button type="button" className="test-button test-button-main" onClick={() => saveVisit(audience, "recording")}>
                                    Yes, record this visit
                                </button>
                            )}
                            <button type="button" className={canRecord ? "test-button" : "test-button test-button-main"} onClick={() => saveVisit(audience, "looking")}>
                                {canRecord ? "Start without recording" : "Start"}
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <p>{task}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button type="button" className="test-button test-button-main" onClick={() => { setStatus(""); setAnswering(true); }}>
                                Answer 5 questions
                            </button>
                            <button type="button" className="test-button" onClick={stop}>
                                {recording ? "Stop recording and close" : "Close"}
                            </button>
                        </div>
                    </>
                )}
            </aside>

            <Modal open={answering} onClose={() => setAnswering(false)} label="Website test questions">
                <form onSubmit={send} className="mx-auto max-w-2xl space-y-5 p-5 sm:p-6">
                    <div>
                        <h2 className="text-2xl font-bold">What did you think?</h2>
                        <p className="mt-1 text-muted">Short answers are fine. Please be blunt, that helps me most.</p>
                    </div>
                    {questions.map((q, i) => (
                        <label key={q} className="block font-semibold">
                            {q}
                            <textarea name={`q${i}`} rows={2} maxLength={300} className="test-answer" />
                        </label>
                    ))}
                    <div className="flex flex-wrap gap-2">
                        <button type="submit" value="copy" className="test-button test-button-main">Copy my answers</button>
                        <button type="submit" value="email" className="test-button">Send by email</button>
                    </div>
                    <p role="status" className="min-h-6 text-sm font-semibold text-accent">{status}</p>
                </form>
            </Modal>
        </>
    );
}
