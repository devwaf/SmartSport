import router from "./route";
const whiteList = ['/pages/login']
router.beforeEach((to,from,next) => {
    const isToken = localStorage.getItem("token")
    if(isToken){
        if(to.path === '/pages/login'){
            next({path:'/'})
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