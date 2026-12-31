// Two-tone line icons: a soft fill for the body, a rounded line on top.
const SHAPES = {
  phone: {
    body: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z",
  },
  email: {
    body: "M6.5 4.5h11a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4Z",
    detail: "m7 9.5 3.7 2.7a2.2 2.2 0 0 0 2.6 0L17 9.5",
  },
  location: {
    body: "M12 21.5c-.8 0-7.5-5.2-7.5-11.4a7.5 7.5 0 0 1 15 0c0 6.2-6.7 11.4-7.5 11.4Z",
    detail: "M12 12.7a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z",
  },
  person: {
    body: "M12 11.5a4.25 4.25 0 1 0 0-8.5 4.25 4.25 0 0 0 0 8.5ZM4 20.5c0-3.3 3.6-5.5 8-5.5s8 2.2 8 5.5Z",
  },
  tag: {
    body: "M3 5.5A2.5 2.5 0 0 1 5.5 3h5.6a2.5 2.5 0 0 1 1.77.73l7.4 7.4a2.5 2.5 0 0 1 0 3.54l-5.6 5.6a2.5 2.5 0 0 1-3.54 0l-7.4-7.4A2.5 2.5 0 0 1 3 11.1Z",
    detail: "M7.75 7.75h.01",
  },
  clock: {
    body: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
    detail: "M12 7.5V12l3 2",
  },
  briefcase: {
    body: "M5.5 7.5h13A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5V10a2.5 2.5 0 0 1 2.5-2.5Z",
    detail: "M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5c5.5 2.3 12.5 2.3 18 0M12 13.5v1.5",
  },
  birthday: {
    body: "M4 20.5v-6A2.5 2.5 0 0 1 6.5 12h11a2.5 2.5 0 0 1 2.5 2.5v6Z",
    detail:
      "M2.5 20.5h19M4 16c1.35 0 1.35 1.3 2.67 1.3S8 16 9.33 16s1.34 1.3 2.67 1.3S13.33 16 14.67 16 16 17.3 17.33 17.3 18.67 16 20 16M12 12V8.7M12 2.8c.9 1 1.3 1.6 1.3 2.3a1.3 1.3 0 0 1-2.6 0c0-.7.4-1.3 1.3-2.3Z",
  },
};

const ContactIcon = ({ name }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-[1.125rem]"
  >
    <path d={SHAPES[name].body} fill="currentColor" fillOpacity="0.22" />
    {SHAPES[name].detail ? <path d={SHAPES[name].detail} /> : null}
  </svg>
);

export default ContactIcon;
