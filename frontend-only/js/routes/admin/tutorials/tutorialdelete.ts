const tutorialDelete = {
    url: (params?: { uuid?: string }) => {
        return params?.uuid
            ? `/admin/tutorials/delete/${params.uuid}`
            : '/admin/tutorials/delete';
    }
};

export default tutorialDelete;
