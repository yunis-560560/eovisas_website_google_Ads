const addEdit = {
    url: (params?: { uuid?: string }) => {
        return params?.uuid
            ? `/admin/tutorials/add-edit/${params.uuid}`
            : '/admin/tutorials/add-edit';
    }
};

export default addEdit;
