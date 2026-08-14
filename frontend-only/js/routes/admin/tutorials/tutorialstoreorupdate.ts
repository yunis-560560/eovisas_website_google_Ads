const tutorialCreateOrUpdate = {
    url: (uuid?: string) => {
        return uuid
            ? `/admin/tutorials/add-edit/${uuid}`
            : '/admin/tutorials/add-edit';
    }
};

export default tutorialCreateOrUpdate;
