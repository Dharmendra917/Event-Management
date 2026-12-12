import AboutSection from "../src/components/AboutSection.jsx";
import ScheduleSection from "../src/components/ScheduleSection.jsx";
import SpeakersSection from "../src/components/SpeakersSection.jsx";
import VenueSection from "../src/components/VenueSection.jsx";
import FaqSection from "../src/components/FaqSection.jsx";
import ContactSection from "../src/components/ContactSection.jsx";

export const puckConfig = {
  components: {
    AboutBlock: {
      label: "About the Event",
      fields: {
        title: { type: "text" },
        body: { type: "textarea" },
      },
      defaultProps: {
        title: "About the Event",
        body: "Tell attendees what your event is about...",
      },
      render: ({ title, body }) => (
        <AboutSection title={title} body={body} />
      ),
    },

    ScheduleBlock: {
      label: "Event Schedule",
      fields: {
        title: { type: "text" },
        items: {
          type: "array",
          getItemSummary: (item) => item.title || "New item",
          arrayFields: {
            time: { type: "text" },
            title: { type: "text" },
            description: { type: "textarea" },
          },
        },
      },
      defaultProps: {
        title: "Schedule",
        items: [],
      },
      render: ({ title, items }) => (
        <ScheduleSection title={title} items={items} />
      ),
    },

    SpeakersBlock: {
      label: "Speakers & Guests",
      fields: {
        title: { type: "text" },
        items: {
          type: "array",
          getItemSummary: (item) => item.name || "New speaker",
          arrayFields: {
            name: { type: "text" },
            role: { type: "text" },
            bio: { type: "textarea" },
          },
        },
      },
      defaultProps: {
        title: "Speakers",
        items: [],
      },
      render: ({ title, items }) => (
        <SpeakersSection title={title} items={items} />
      ),
    },

    VenueBlock: {
      label: "Venue Details",
      fields: {
        title: { type: "text" },
        address: { type: "textarea" },
      },
      defaultProps: {
        title: "Venue",
        address: "",
      },
      render: ({ title, address }) => (
        <VenueSection title={title} address={address} />
      ),
    },

    FaqBlock: {
      label: "FAQs",
      fields: {
        title: { type: "text" },
        items: {
          type: "array",
          getItemSummary: (item) => item.question || "New FAQ",
          arrayFields: {
            question: { type: "text" },
            answer: { type: "textarea" },
          },
        },
      },
      defaultProps: {
        title: "FAQs",
        items: [],
      },
      render: ({ title, items }) => (
        <FaqSection title={title} items={items} />
      ),
    },

    ContactBlock: {
      label: "Contact Information",
      fields: {
        title: { type: "text" },
        email: { type: "text" },
        phone: { type: "text" },
        address: { type: "textarea" },
      },
      defaultProps: {
        title: "Contact Us",
        email: "",
        phone: "",
        address: "",
      },
      render: ({ title, email, phone, address }) => (
        <ContactSection
          title={title}
          email={email}
          phone={phone}
          address={address}
        />
      ),
    },
  },

  // Left sidebar grouping
  categories: {
    content: {
      title: "Content Sections",
      components: ["AboutBlock"],
    },
    schedule: {
      title: "Event Details",
      components: ["ScheduleBlock", "VenueBlock"],
    },
    people: {
      title: "People & Support",
      components: ["SpeakersBlock", "FaqBlock", "ContactBlock"],
    },
  },
};