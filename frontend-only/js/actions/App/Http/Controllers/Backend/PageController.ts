import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults, validateParameters } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Backend\PageController::show
 * @see app/Http/Controllers/Backend/PageController.php:30
 * @route '/page/{slug}'
 */
export const show = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/page/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\PageController::show
 * @see app/Http/Controllers/Backend/PageController.php:30
 * @route '/page/{slug}'
 */
show.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                }

    return show.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\PageController::show
 * @see app/Http/Controllers/Backend/PageController.php:30
 * @route '/page/{slug}'
 */
show.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\PageController::show
 * @see app/Http/Controllers/Backend/PageController.php:30
 * @route '/page/{slug}'
 */
show.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\PageController::index
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route '/admin/pages'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/pages',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\PageController::index
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route '/admin/pages'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\PageController::index
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route '/admin/pages'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\PageController::index
 * @see app/Http/Controllers/Backend/PageController.php:14
 * @route '/admin/pages'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\PageController::createoredit
 * @see app/Http/Controllers/Backend/PageController.php:41
 * @route '/admin/pages/add-edit/{uuid?}'
 */
export const createoredit = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})

createoredit.definition = {
    methods: ["get","head"],
    url: '/admin/pages/add-edit/{uuid?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\PageController::createoredit
 * @see app/Http/Controllers/Backend/PageController.php:41
 * @route '/admin/pages/add-edit/{uuid?}'
 */
createoredit.url = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        uuid: args?.uuid,
                }

    return createoredit.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\PageController::createoredit
 * @see app/Http/Controllers/Backend/PageController.php:41
 * @route '/admin/pages/add-edit/{uuid?}'
 */
createoredit.get = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: createoredit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\PageController::createoredit
 * @see app/Http/Controllers/Backend/PageController.php:41
 * @route '/admin/pages/add-edit/{uuid?}'
 */
createoredit.head = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: createoredit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Backend\PageController::storeorupdate
 * @see app/Http/Controllers/Backend/PageController.php:63
 * @route '/admin/pages/add-edit/{uuid?}'
 */
export const storeorupdate = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ["post"],
    url: '/admin/pages/add-edit/{uuid?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Backend\PageController::storeorupdate
 * @see app/Http/Controllers/Backend/PageController.php:63
 * @route '/admin/pages/add-edit/{uuid?}'
 */
storeorupdate.url = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        uuid: args?.uuid,
                }

    return storeorupdate.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\PageController::storeorupdate
 * @see app/Http/Controllers/Backend/PageController.php:63
 * @route '/admin/pages/add-edit/{uuid?}'
 */
storeorupdate.post = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Backend\PageController::deleteMethod
 * @see app/Http/Controllers/Backend/PageController.php:90
 * @route '/admin/pages/delete/{uuid?}'
 */
export const deleteMethod = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

deleteMethod.definition = {
    methods: ["delete"],
    url: '/admin/pages/delete/{uuid?}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Backend\PageController::deleteMethod
 * @see app/Http/Controllers/Backend/PageController.php:90
 * @route '/admin/pages/delete/{uuid?}'
 */
deleteMethod.url = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
            "uuid",
        ])

    const parsedArgs = {
                        uuid: args?.uuid,
                }

    return deleteMethod.definition.url
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\PageController::deleteMethod
 * @see app/Http/Controllers/Backend/PageController.php:90
 * @route '/admin/pages/delete/{uuid?}'
 */
deleteMethod.delete = (args?: { uuid?: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: deleteMethod.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route '/admin/contact-us'
 */
export const contactUs = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contactUs.url(options),
    method: 'get',
})

contactUs.definition = {
    methods: ["get","head"],
    url: '/admin/contact-us',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route '/admin/contact-us'
 */
contactUs.url = (options?: RouteQueryOptions) => {
    return contactUs.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route '/admin/contact-us'
 */
contactUs.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contactUs.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Backend\PageController::contactUs
 * @see app/Http/Controllers/Backend/PageController.php:106
 * @route '/admin/contact-us'
 */
contactUs.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: contactUs.url(options),
    method: 'head',
})
const PageController = { show, index, createoredit, storeorupdate, deleteMethod, contactUs, delete: deleteMethod }

export default PageController
