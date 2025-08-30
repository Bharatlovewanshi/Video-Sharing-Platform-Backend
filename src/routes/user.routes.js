import { Router } from "express";
import  {registerUser, loginUser, loggedOutUser, refreshAccessToken, 
         changeCurrentPassword, getCurrentUser, updateAccountDetails, 
         updateUserAvatar, updateUserCoverImage, getUserChannelProfile, 
         getWatchHistory } from '../controllers/user.controller.js';
import {upload} from "../middlewares/multer.middleware.js";
import {verifyJWT} from "../middlewares/auth.middlewares.js"


const router = Router();

router.route("/register").post(
    upload.fields([
        {name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1 
        }
    ]),
    registerUser)

    router.route('/login').post(loginUser) //done
    router.route('/logout').post(verifyJWT, loggedOutUser) //done
    router.route("/refresh-token").post(refreshAccessToken)
    router.route('/change-password').post(verifyJWT, changeCurrentPassword) //done
    router.route('/current-user').get(verifyJWT, getCurrentUser) //done
    router.route('/update-account').patch(verifyJWT, updateAccountDetails) //done
    router.route('/avatar').patch(verifyJWT, upload.single("avatar"), updateUserAvatar) //done
    router.route('/cover-image').patch(verifyJWT, upload.single('coverImage'), updateUserCoverImage)
    router.route('/c/:username').get(verifyJWT, getUserChannelProfile) //done
    router.route('/history').get(verifyJWT, getWatchHistory) //done


export default router;