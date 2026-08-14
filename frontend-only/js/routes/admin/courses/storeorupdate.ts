import { queryParams, type QueryParams, validateParameters } from './../../../wayfinder'

/**
 * @see \App\Http\Controllers\Backend\CoursesController::storeorupdate
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/add-edit/{uuid?}
 */
export const storeorupdate = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

storeorupdate.definition = {
    methods: ['post'],
    url: '\/admin\/universities\/{university}\/courses\/add-edit\/{uuid?}',
}

/**
 * @see \App\Http\Controllers\Backend\CoursesController::storeorupdate
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/add-edit/{uuid?}
 */
storeorupdate.url = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }) => {
    if (Array.isArray(args)) {
        args = {
            university: args[0],
            uuid: args[1],
        }
    }

    validateParameters(args, [
        "uuid",
   ])

    const parsedArgs = {
        university: args.university,
        uuid: args.uuid,
    }

    return storeorupdate.definition.url
            .replace('{university}', parsedArgs.university.toString())
            .replace('{uuid?}', parsedArgs.uuid?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see \App\Http\Controllers\Backend\CoursesController::storeorupdate
 * @see app/Http/Controllers/Backend/CoursesController.php:0
 * @route /admin/universities/{university}/courses/add-edit/{uuid?}
 */
storeorupdate.post = (args: { university: string | number, uuid?: string | number } | [university: string | number, uuid: string | number], options?: { query?: QueryParams, mergeQuery?: QueryParams }): {
    url: string,
    method: 'post',
} => ({
    url: storeorupdate.url(args, options),
    method: 'post',
})

export default storeorupdate
