import { queryParams, type QueryParams } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::store
 * @see app/Http/Controllers/Backend/FormBuilderController.php:66
 * @route /admin/form-builder/{visa_type}/{country_id}/builder-mode
 */
export const store = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ['post'],
    url: '\/admin\/form-builder\/{visa_type}\/{country_id}\/builder-mode',
}

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::store
 * @see app/Http/Controllers/Backend/FormBuilderController.php:66
 * @route /admin/form-builder/{visa_type}/{country_id}/builder-mode
 */
store.url = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (Array.isArray(args)) {
        args = {
            visa_type: args[0],
            country_id: args[1],
        }
    }

    const parsedArgs = {
        visa_type: args.visa_type,
        country_id: args.country_id,
    }

    return store.definition.url
            .replace('{visa_type}', parsedArgs.visa_type.toString())
            .replace('{country_id}', parsedArgs.country_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::store
 * @see app/Http/Controllers/Backend/FormBuilderController.php:66
 * @route /admin/form-builder/{visa_type}/{country_id}/builder-mode
 */
store.post = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: store.url(args, options),
    method: 'post',
})

export default store
