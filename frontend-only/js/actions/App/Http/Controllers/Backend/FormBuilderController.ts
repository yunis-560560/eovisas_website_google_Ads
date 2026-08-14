import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\FormBuilderController::redirect
 * @see app/Http/Controllers/Backend/FormBuilderController.php:15
 * @route '/admin/form-builder-redirect'
 */
export const redirect = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: redirect.url(options),
    method: 'post',
})

redirect.definition = {
    methods: ["post"],
    url: '/admin/form-builder-redirect',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\FormBuilderController::redirect
 * @see app/Http/Controllers/Backend/FormBuilderController.php:15
 * @route '/admin/form-builder-redirect'
 */
redirect.url = (options?: RouteQueryOptions) => {
    return redirect.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\FormBuilderController::redirect
 * @see app/Http/Controllers/Backend/FormBuilderController.php:15
 * @route '/admin/form-builder-redirect'
 */
redirect.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: redirect.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\FormBuilderController::index
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route '/admin/form-builder/{visa_type}/{country_id}/builder-mode'
 */
export const index = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/form-builder/{visa_type}/{country_id}/builder-mode',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\FormBuilderController::index
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route '/admin/form-builder/{visa_type}/{country_id}/builder-mode'
 */
index.url = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    visa_type: args[0],
                    country_id: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        visa_type: args.visa_type,
                                country_id: args.country_id,
                }

    return index.definition.url
            .replace('{visa_type}', parsedArgs.visa_type.toString())
            .replace('{country_id}', parsedArgs.country_id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\FormBuilderController::index
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route '/admin/form-builder/{visa_type}/{country_id}/builder-mode'
 */
index.get = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\FormBuilderController::index
 * @see app/Http/Controllers/Backend/FormBuilderController.php:39
 * @route '/admin/form-builder/{visa_type}/{country_id}/builder-mode'
 */
index.head = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\FormBuilderController::store
 * @see app/Http/Controllers/Backend/FormBuilderController.php:66
 * @route '/admin/form-builder/{visa_type}/{country_id}/builder-mode'
 */
export const store = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/form-builder/{visa_type}/{country_id}/builder-mode',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\FormBuilderController::store
 * @see app/Http/Controllers/Backend/FormBuilderController.php:66
 * @route '/admin/form-builder/{visa_type}/{country_id}/builder-mode'
 */
store.url = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    visa_type: args[0],
                    country_id: args[1],
                }
    }

    args = applyUrlDefaults(args)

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
 * @route '/admin/form-builder/{visa_type}/{country_id}/builder-mode'
 */
store.post = (args: { visa_type: string | number, country_id: string | number } | [visa_type: string | number, country_id: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})
const FormBuilderController = { redirect, index, store }

export default FormBuilderController
