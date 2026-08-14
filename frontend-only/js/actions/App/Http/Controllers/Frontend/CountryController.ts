import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\CountryController::index
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route '/country/{slug}'
 */
export const index = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/country/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\CountryController::index
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route '/country/{slug}'
 */
index.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return index.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\CountryController::index
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route '/country/{slug}'
 */
index.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\CountryController::index
 * @see app/Http/Controllers/Frontend/CountryController.php:16
 * @route '/country/{slug}'
 */
index.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\CountryController::search
 * @see app/Http/Controllers/Frontend/CountryController.php:53
 * @route '/countries'
 */
export const search = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})

search.definition = {
    methods: ["get","head"],
    url: '/countries',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\CountryController::search
 * @see app/Http/Controllers/Frontend/CountryController.php:53
 * @route '/countries'
 */
search.url = (options?: RouteQueryOptions) => {
    return search.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\CountryController::search
 * @see app/Http/Controllers/Frontend/CountryController.php:53
 * @route '/countries'
 */
search.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\CountryController::search
 * @see app/Http/Controllers/Frontend/CountryController.php:53
 * @route '/countries'
 */
search.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: search.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\CountryController::downloadChecklist
 * @see app/Http/Controllers/Frontend/CountryController.php:65
 * @route '/countries/{uuid}/download-checklist'
 */
export const downloadChecklist = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: downloadChecklist.url(args, options),
    method: 'post',
})

downloadChecklist.definition = {
    methods: ["post"],
    url: '/countries/{uuid}/download-checklist',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\CountryController::downloadChecklist
 * @see app/Http/Controllers/Frontend/CountryController.php:65
 * @route '/countries/{uuid}/download-checklist'
 */
downloadChecklist.url = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { uuid: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    uuid: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        uuid: args.uuid,
                }

    return downloadChecklist.definition.url
            .replace('{uuid}', parsedArgs.uuid.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\CountryController::downloadChecklist
 * @see app/Http/Controllers/Frontend/CountryController.php:65
 * @route '/countries/{uuid}/download-checklist'
 */
downloadChecklist.post = (args: { uuid: string | number } | [uuid: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: downloadChecklist.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\CountryController::getChecklistFile
 * @see app/Http/Controllers/Frontend/CountryController.php:94
 * @route '/checklists/{entry}/download'
 */
export const getChecklistFile = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getChecklistFile.url(args, options),
    method: 'get',
})

getChecklistFile.definition = {
    methods: ["get","head"],
    url: '/checklists/{entry}/download',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\CountryController::getChecklistFile
 * @see app/Http/Controllers/Frontend/CountryController.php:94
 * @route '/checklists/{entry}/download'
 */
getChecklistFile.url = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { entry: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'uuid' in args) {
            args = { entry: args.uuid }
        }
    
    if (Array.isArray(args)) {
        args = {
                    entry: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        entry: typeof args.entry === 'object'
                ? args.entry.uuid
                : args.entry,
                }

    return getChecklistFile.definition.url
            .replace('{entry}', parsedArgs.entry.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\CountryController::getChecklistFile
 * @see app/Http/Controllers/Frontend/CountryController.php:94
 * @route '/checklists/{entry}/download'
 */
getChecklistFile.get = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: getChecklistFile.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\CountryController::getChecklistFile
 * @see app/Http/Controllers/Frontend/CountryController.php:94
 * @route '/checklists/{entry}/download'
 */
getChecklistFile.head = (args: { entry: string | { uuid: string } } | [entry: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: getChecklistFile.url(args, options),
    method: 'head',
})
const CountryController = { index, search, downloadChecklist, getChecklistFile }

export default CountryController
