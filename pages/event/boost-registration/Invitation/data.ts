import type { GetBoostRegistrationInvitation } from "./index";

export const getBoostRegistrationInvitation: GetBoostRegistrationInvitation = {
    meta: {
    id: "boost-registration-invitation", //surface template id
    version: 1,
    title: "Boost Registration Invitation",
    description: "Personalized invitation page for boost registration event flow.",
    createdBy: "dl-public-frontend",
    createdAt: "2026-04-02T00:00:00.000Z",
    campaignId: "boost-registration-campaign",
    recipientId: "venkatesh",
    invitationId: "boost-registration-invitation", //surface id
  },
  data: {
    theme: {
      primary: "#6941C6",
      secondary: "#414651",
    },
    headText: "A personal invitation, just for you",
    blocks: [
        {
          id: "hero-primary",
          type: "hero1",
          enabled: true,
          order: 10,
          props: {
            avatarSrc: "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
            inviteeName: "Venkatesh!", //title
            title: "You're invited to Product Leaders Forum Bangalore 2026",
            description:
              "A curated gathering of product leaders shaping the next decade of product innovation, AI, and digital experiences.",
          },
        },
        {
          id: "social-proof-primary",
          type: "socialProof1",
          enabled: true,
          order: 20,
          props: {
            title:
              "38 other product leaders from Google, Uber and Microsoft are already attending this event",
            avatarSrcs: [
              "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
              "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
              "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
              "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
              "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
              "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
            ],
            description:
              "You might know some of them. Join fellow product leaders who have already confirmed their spot.",
          },
        },
        {
          id: "event-detail-primary",
          type: "infoItem1",
          enabled: true,
          order: 30,
          props: {
            title: "Event details at a glance",
            items: [
              {
                icon: "Building2",
                title: "Event",
                subtitle: "Product Leaders Forum Bangalore 2026",
                link: "https://www.productleadersforum.com/bangalore-2026",
              },
              {
                icon: "CalendarCheck2",
                title: "Dates",
                subtitle: "June 14 - 15, 2026",
              },
              {
                icon: "MapPin",
                title: "Venue",
                subtitle: "The Leela Palace, Bangalore",
                link: "https://www.google.com/maps/place/The+Leela+Palace+Bangalore/@12.9715987,77.5637109,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae1670c9b44e6d:0x5d8473686623f517!8m2!3d12.9715987!4d77.5658996!16s%2Fg%2F11c4022jzn?entry=ttu&g_ep=EgoyMDI2MDIyMi4wIKXMDSoASAFQAw%3D%3D",
              },
              {
                icon: "Clock4",
                title: "Duration",
                subtitle: "6:00 PM - 7:00 PM",
              },
            ],
          },
        },
        {
          id: "video-primary",
          type: "videoSection1",
          enabled: true,
          order: 40,
          props: {
            title: "A personal message for you, Aarav",
            description: "Priya recorded this short invitation to personally invite you.",
          },
        },
        {
          id: "bullet-why-attend",
          type: "bulletPoints1",
          enabled: true,
          order: 50,
          props: {
            title: "Why product leaders are attending",
            bulletPoints: [
              {
                icon: "CircleCheck",
                title: "Learn how leading product teams are navigating AI product transformation",
              },
              {
                icon: "CircleCheck",
                title: "Discover practical frameworks used by top product leaders",
              },
              {
                icon: "CircleCheck",
                title: "Hear real stories from companies building globally competitive products",
              },
              {
                icon: "CircleCheck",
                title: "Build relationships with experienced product leaders across industries",
              },
            ],
          },
        },
        {
          id: "bullet-what-youll-experience",
          type: "bulletPoints1",
          enabled: true,
          order: 60,
          props: {
            title: "What you'll experience",
            bulletPoints: [
              {
                icon: "CircleCheck",
                title: "Learn how leading product teams are navigating AI product transformation",
              },
              {
                icon: "CircleCheck",
                title: "Discover practical frameworks used by top product leaders",
              },
              {
                icon: "CircleCheck",
                title: "Hear real stories from companies building globally competitive products",
              },
              {
                icon: "CircleCheck",
                title: "Build relationships with experienced product leaders across industries",
              },
            ],
          },
        },
        {
          id: "resources-primary",
          type: "additionalResources1",
          enabled: true,
          order: 70,
          props: {
            title: "We've also prepared something for you",
            description:
              "As part of this invitation, we've shared a resource many product leaders find useful before attending.",
            resource: {
              mainIcon: "FileHeart",
              actionIcon: "Download",
              title: "The Product Leadership Playbook 2026",
              subtitle:
                "A curated guide covering emerging product leadership trends, AI transformation strategies, and modern product frameworks.",
              buttonText: "Download the playbook",
            },
          },
        },
        {
          id: "form-primary",
          type: "formSection1",
          enabled: true,
          order: 80,
          props: {
            title: "Reserve your seat",
            submitButtonText: "Reserve your seat",
            description: "Please fill in the form below to reserve your seat at the event.",
            formId: "boost-registration-invitation",
            layout: {
              columns: 2,
              gap: "md",
            },
            fields: [
              {
                name: "firstName",
                id: "field-firstName",
                label: "First name",
                type: "text",
                required: false,
                placeholder: "First name",
                default: { value: "" },
                ui: {
                  colSpan: 1,
                  variant: "outlined",
                  size: "md",
                },
              },
              {
                name: "lastName",
                id: "field-lastName",
                label: "Last name",
                type: "text",
                required: false,
                placeholder: "Last name",
                default: { value: "" },
                ui: {
                  colSpan: 1,
                  variant: "outlined",
                  size: "md",
                },
              },
              {
                name: "workEmail",
                id: "field-workEmail",
                label: "Work email",
                type: "email",
                required: true,
                placeholder: "Work email",
                default: { value: "" },
                ui: {
                  colSpan: 2,
                  variant: "outlined",
                  size: "md",
                },
              },
            ],
          },
        },
      ],
  },
};
