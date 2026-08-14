import { queryParams, type QueryParams } from './../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::formBuilder
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route /admin/form-builder/{visa_type}/{country_id}/builder-mode
 */
export const formBuilder = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: formBuilder.url(args, options),
    method: 'get',
})

formBuilder.definition = {
    methods: ['get','head'],
    url: '\/admin\/form-builder\/{visa_type}\/{country_id}\/builder-mode',
}

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::formBuilder
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route /admin/form-builder/{visa_type}/{country_id}/builder-mode
 */
formBuilder.url = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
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

    return formBuilder.definition.url
            .replace('{visa_type}', parsedArgs.visa_type.toString())
            .replace('{country_id}', parsedArgs.country_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::formBuilder
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route /admin/form-builder/{visa_type}/{country_id}/builder-mode
 */
formBuilder.get = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'get',
} => ({
    url: formBuilder.url(args, options),
    method: 'get',
})

/**
 * @see \App\Http\Controllers\Backend\FormBuilderController::formBuilder
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route /admin/form-builder/{visa_type}/{country_id}/builder-mode
 */
formBuilder.head = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'head',
} => ({
    url: formBuilder.url(args, options),
    method: 'head',
})

export default formBuilder
