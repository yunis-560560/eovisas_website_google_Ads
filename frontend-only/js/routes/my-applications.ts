const myApplications = {
    index: {
        url: () => '/my-applications'
    },

    list: {
        url: () => '/my-applications'
    },

    show: {
        url: (token: string) => `/my-applications/${token}`
    },

    edit: {
        url: (token: string) => `/application/${token}`
    },

    destroy: {
        url: (token: string) => `/application/delete/${token}`
    }
};

export default myApplications;
