export const data = {
  meta: {
    surfaceTemplateId: "boost-registration-invitation-success",
    title: "Boost Registration Invitation Success",
    description: "Personalized invitation page for boost registration event flow.",
    surfaceId: "boost-registration-invitation-success",
  },
  data: {
    activeScreenId: "boost-registration-invite-screen-2",
    screens: [
      {
        id: "boost-registration-invite-screen-1",
        enabled: true,
        order: 1,
        theme: {
          primary: "#6941C6",
          secondary: "#414651",
          bodyBlock: "body2",
        },
        blocks: [
          {
            id: "invitation-section",
            type: "invitationSection1",
            enabled: true,
            order: 1,
            props: {
              avatarSrc:
                "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
              headlineText: "{{firstName}}",
              title: "You are invited to the Product Leaders Forum Bangalore 2026",
              description:
                "A curated gathering of product leaders shaping the next decade of product innovation.",
            },
          },
        ],
      },
      {
        id: "boost-registration-invite-screen-2",
        enabled: true,
        order: 2,
        theme: {
          primary: "#6941C6",
          secondary: "#414651",
          bodyBlock: "body1",
          titleText: "A personal invitation, just for you",
        },
        blocks: [
            {
              id: "header-primary",
              type: "header1",
              enabled: true,
              order: 10,
              props: {
                avatarSrc:
                  "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
                headlineText: "{{firstName}} {{lastName}}!",
                title: "You're invi to Product Leaders Forum Bangalore 2026",
                description:
                  "A curated gathering of product leaders shaping the next decade of product innovation, AI, and digital experiences.",
              },
            },
            {
              id: "divider-1",
              type: "divider1",
              enabled: true,
              order: 15,
              props: {},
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
              id: "divider-2",
              type: "divider1",
              enabled: true,
              order: 25,
              props: {},
            },
            {
              id: "event-detail-primary-1",
              type: "eventDetails1",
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
              id: "divider-3",
              type: "divider1",
              enabled: true,
              order: 35,
              props: {},
            },
            {
              id: "video-primary",
              type: "videoSection1",
              enabled: true,
              order: 40,
              props: {
                title: "A personal message for you, {{firstName}}",
                description: "Priya recorded this short invitation to personally invite you.",
              },
            },
            {
              id: "divider-4",
              type: "divider1",
              enabled: true,
              order: 45,
              props: {},
            },
            {
              id: "bullet-why-attend",
              type: "bulletSection1",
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
              id: "divider-5",
              type: "divider1",
              enabled: true,
              order: 55,
              props: {},
            },
            {
              id: "bullet-what-youll-experience",
              type: "bulletSection1",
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
              id: "divider-6",
              type: "divider1",
              enabled: true,
              order: 65,
              props: {},
            },
            {
              id: "resources-primary",
              type: "resourceSection1",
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
              id: "divider-7",
              type: "divider1",
              enabled: true,
              order: 75,
              props: {},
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
                    enabled: true,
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
                    enabled: true,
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
                    enabled: true,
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
            {
              id: "divider-7",
              type: "divider1",
              enabled: true,
              order: 80,
              props: {},
            },
          {
            id: "footer-primary",
            type: "footer1",
            enabled: true,
            order: 85,
            props: {
              title: "Can't attend this time?",
              description: "You can still help someone from your team attend.",
              buttonText: "Recommend a friend",
            },
          },
          ],
      },
      {
        id: "boost-registration-invite-screen-3",
        enabled: true,
        order: 3,
        theme: {
          primary: "#6941C6",
          secondary: "#414651",
          bodyBlock: "body1",
          titleText: "",
        },
        blocks: [
          {
            id: "header-secondary",
            type: "header2",
            enabled: true,
            order: 1,
            props: {
              title: "Thank You",
              description:
                "{{firstName}}, your seat has been reserved for Product Leaders Forum Bangalore 2026.",
            },
          },
          {
            id: "divider-1",
            type: "divider1",
            enabled: true,
            order: 2,
            props: {},
          },
          {
            id: "add-event-to-calendar-1",
            type: "addEventToCalendar1",
            enabled: true,
            order: 3,
            props: {
              sectionTitle: "Add this event to your calendar",
              mainIcon: "CalendarIcon",
              title: "Product Leaders Forum Bangalore 2026",
              time: "June 14–15, 2026",
              location: "The Leela Palace, Bangalore",
              buttonText1: "Google Calendar",
              buttonText2: "Outlook",
              buttonText3: "Apple Calendar",
            },
          },
          {
            id: "divider-2",
            type: "divider1",
            enabled: true,
            order: 4,
            props: {},
          },
          {
            id: "event-detail-primary",
            type: "eventDetails1",
            enabled: true,
            order: 5,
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
            id: "divider-3",
            type: "divider1",
            enabled: true,
            order: 6,
            props: {},
          },
          {
            id: "resources-primary",
            type: "resourceSection1",
            enabled: true,
            order: 7,
            props: {
              title: "Your free resource",
              description: "A guide many product leaders use to prepare for this event.",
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
            id: "divider-4",
            type: "divider1",
            enabled: true,
            order: 8,
            props: {},
          },
          {
            id: "footer-secondary",
            type: "footer2",
            enabled: true,
            order: 9,
            props: {
              title: "It's always better with friends",
              description: "Invite colleagues or friends who might benefit from this event.",
              buttonText1: "Recommend a friend",
              buttonText2: "Share that you’re attending",
              buttonIcon1: "UserPlus",
              buttonIcon2: "Share2",
              footertext: "For every successful referral, we plant a tree. 🌱",
            },
          },
        ],
      },
    ],
  },
  variables: [
    {
      name: "firstName",
      value: "Aarav",
      previewValue: "milan",
      fallbackValue: "lastname",
      type: "text",
    },
    {
      name: "lastName",
      value: "Kumar",
      previewValue: "kumar",
      fallbackValue: "lastname",
      type: "text",
    }
  ],
};
