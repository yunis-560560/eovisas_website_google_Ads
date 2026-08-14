import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::generateApplicationToken
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route '/generate-application/{course}'
 */
export const generateApplicationToken = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateApplicationToken.url(args, options),
    method: 'get',
})

generateApplicationToken.definition = {
    methods: ["get","head"],
    url: '/generate-application/{course}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::generateApplicationToken
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route '/generate-application/{course}'
 */
generateApplicationToken.url = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { course: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'uuid' in args) {
            args = { course: args.uuid }
        }
    
    if (Array.isArray(args)) {
        args = {
                    course: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        course: typeof args.course === 'object'
                ? args.course.uuid
                : args.course,
                }

    return generateApplicationToken.definition.url
            .replace('{course}', parsedArgs.course.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::generateApplicationToken
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route '/generate-application/{course}'
 */
generateApplicationToken.get = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateApplicationToken.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::generateApplicationToken
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:27
 * @route '/generate-application/{course}'
 */
generateApplicationToken.head = (args: { course: string | { uuid: string } } | [course: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: generateApplicationToken.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::index
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route '/course-application/{token}'
 */
export const index = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/course-application/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::index
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route '/course-application/{token}'
 */
index.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        token: args.token,
                }

    return index.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::index
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route '/course-application/{token}'
 */
index.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::index
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:107
 * @route '/course-application/{token}'
 */
index.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::store
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:155
 * @route '/course-application/{token}'
 */
export const store = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/course-application/{token}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::store
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:155
 * @route '/course-application/{token}'
 */
store.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        token: args.token,
                }

    return store.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::store
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:155
 * @route '/course-application/{token}'
 */
store.post = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::uploadDocuments
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:204
 * @route '/course-application-upload/{token}'
 */
export const uploadDocuments = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadDocuments.url(args, options),
    method: 'post',
})

uploadDocuments.definition = {
    methods: ["post"],
    url: '/course-application-upload/{token}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::uploadDocuments
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:204
 * @route '/course-application-upload/{token}'
 */
uploadDocuments.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    token: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        token: args.token,
                }

    return uploadDocuments.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Frontend\StudentApplicationProcess::uploadDocuments
 * @see app/Http/Controllers/Frontend/StudentApplicationProcess.php:204
 * @route '/course-application-upload/{token}'
 */
uploadDocuments.post = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadDocuments.url(args, options),
    method: 'post',
})
const StudentApplicationProcess = { generateApplicationToken, index, store, uploadDocuments }

export default StudentApplicationProcess
