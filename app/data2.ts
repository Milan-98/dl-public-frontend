export const data = {
    meta: {
      surfaceTemplateId: "boost-registration-invitation-success",
      title: "Boost Registration Invitation Success",
      description: "Personalized invitation page for boost registration event flow.",
      surfaceId: "boost-registration-invitation-success",
    },
    data: {
      theme: {
        primary: "#6941C6",
        secondary: "#414651",
        bodyBlock: "body1",
        titleText: "A personal invitation, just for you namma",
      },
      blocks: [
        {
          id: "header-secondary",
          type: "header2",
          enabled: true,
          order: 1,
          props: {
            title: "Thank You",
            description: "Aarav, your seat has been reserved for Product Leaders Forum Bangalore 2026.",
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
                MainIcon: "CalendarIcon",
                title: "Product Leaders Forum Bangalore 2026",
                time: "June 14–15, 2026",
                location: "The Leela Palace, Bangalore",
                buttonText1: "Google Calendar",
                buttonText2: "Outlook",
                buttonText3: "Apple Calendar",
            },
        }

      ],
    },
  };
