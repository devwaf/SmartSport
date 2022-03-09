const routes = [
    {
        name:"Index",
        path:"/",
        meta:{title:"首页"},
        component:()=>import("@/pages/home/home.vue")
    },


    {
        name:"Login",
        path:"/pages/login",
        meta:{title:"登录"},
        component:()=>import("@/pages/login/index.vue")
    },
    {
        name:"Register",
        path:"/pages/register",
        meta:{title:"注册"},
        component:()=>import("@/pages/login/register.vue")
    },

    {
        name:"Motion",
        path:"/pages/home/motion",
        meta:{title:"运动"},
        component:()=>import("@/pages/home/motion/index.vue")
    },
    {
        name:"UpVideo",
        path:"/pages/home/motion/upVideo",
        meta:{title:"视频上传"},
        component:()=>import("@/pages/home/motion/children/upVideo.vue")
    },
    

    {
        name:"MotoinDetail",
        path:"/pages/home/motion/motoinDetail",
        meta:{title:"运动详情"},
        component:()=>import("@/pages/home/motion/children/motoinDetail.vue")
    },
    {
        name:"MotoinEdit",
        path:"/pages/home/motion/MotoinEdit",
        meta:{title:"运动详情"},
        component:()=>import("@/pages/home/motion/children/motoinEdit.vue")
    },
    {
        name:"VideoDetail",
        path:"/pages/home/motion/videoDetail",
        meta:{title:"视频详情"},
        component:()=>import("@/pages/home/motion/children/videoDetail.vue")
    },
    {
        name:"VideotapeDetail",
        path:"/pages/home/motion/videotapeDetail",
        meta:{title:"录像界面"},
        component:()=>import("@/pages/home/motion/children/videotapeDetail.vue")
    },


    {
        name:"Recode",
        path:"/pages/home/recode",
        meta:{title:"记录"},
        component:()=>import("@/pages/home/recode/index.vue")
    },
    {
        name:"TestDetial",
        path:"/pages/home/recode/testDetial",
        meta:{title:"检测详情"},
        component:()=>import("@/pages/home/recode/children/testDetial.vue")
    },
    {
        name:"HistoryRecode",
        path:"/pages/home/recode/historyRecode",
        meta:{title:"历史记录"},
        component:()=>import("@/pages/home/recode/children/historyRecode.vue")
    },
    {
        name:"MotionData",
        path:"/pages/home/recode/motionData",
        meta:{title:"运动数据"},
        component:()=>import("@/pages/home/recode/children/motionData.vue")
    },

    
    {
        name:"My",
        path:"/pages/home/my",
        meta:{title:"我的"},
        component:()=>import("@/pages/home/my/index.vue")
    },
    {
        name:"HelpAndFace",
        path:"/pages/home/my/helpAndFace",
        meta:{title:"帮助与反馈"},
        component:()=>import("@/pages/home/my/children/helpAndFace.vue")
    },
    {
        name:"EditMyData",
        path:"/pages/home/my/editMyData",
        meta:{title:"编辑资料"},
        component:()=>import("@/pages/home/my/children/editMyData.vue")
    },
]
export default routes
