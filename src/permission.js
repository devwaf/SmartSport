import router from "./route";
const whiteList = ['/pages/login','/pages/forgetPassword','/pages/register']
router.beforeEach((to,from,next) => {
    const isToken = localStorage.getItem("token")
    if(isToken){
        if(to.path === '/'){
            next({path:'/pages/login'})
        } else{
            next()
        }
    } else{
        if (whiteList.indexOf(to.path) !== -1) {
            next()
        } else {
            next('/pages/login')
        }
    }
    next()
})
router.afterEach(() => { })