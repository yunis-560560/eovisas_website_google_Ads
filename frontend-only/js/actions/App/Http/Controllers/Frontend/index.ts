import HomeController from './HomeController'
import NewsletterController from './NewsletterController'
import CountryController from './CountryController'
import UniversityController from './UniversityController'
import ProcessApplicationController from './ProcessApplicationController'
import AuthController from './AuthController'
import BlogController from './BlogController'
import APIController from './APIController'
import StudentApplicationProcess from './StudentApplicationProcess'
const Frontend = {
    HomeController: Object.assign(HomeController, HomeController),
NewsletterController: Object.assign(NewsletterController, NewsletterController),
CountryController: Object.assign(CountryController, CountryController),
UniversityController: Object.assign(UniversityController, UniversityController),
ProcessApplicationController: Object.assign(ProcessApplicationController, ProcessApplicationController),
AuthController: Object.assign(AuthController, AuthController),
BlogController: Object.assign(BlogController, BlogController),
APIController: Object.assign(APIController, APIController),
StudentApplicationProcess: Object.assign(StudentApplicationProcess, StudentApplicationProcess),
}

export default Frontend
