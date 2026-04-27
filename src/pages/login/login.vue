<template>
	<div>
		<div class="login-container" :style="{'backgroundImage': indexBgUrl?`url(${$config.baseUrl + indexBgUrl})`:''}">
			<el-form ref="loginForm" :model="loginForm" :rules="rules" class="login_form animate__animated animate__">
				<div class="login_form2">
					<div class="login-title">	基于springboot物流企业运力匹配与订单实时跟踪系统设计与实现</div>
					<div v-if="loginType==1" class="list-item" prop="username">
						<div class="lable">
							账号：
						</div>
						<input v-model="loginForm.username" placeholder="请输入账号：">
					</div>
					<div v-if="loginType==1" class="list-item" prop="password">
						<div class="lable">
							密码：
						</div>
						<div class="password-box">
							<input v-model="loginForm.password" placeholder="请输入密码：" :type="showPassword?'text':'password'">
							<span class="icon iconfont" :class="showPassword?'icon-liulan13':'icon-liulan17'" @click="showPassword=!showPassword"></span>
						</div>
					</div>

					<div class="list-item" v-if="roles.length>1&&loginType<=2">
						<div class="lable">
							角色：
						</div>
						<div class="list-type" prop="role">
							<el-radio v-model="loginForm.tableName" :label="item.tableName" v-for="(item, index) in roles" :key="index" @change.native="getCurrentRow(item)">{{item.roleName}}</el-radio>
						</div>
					</div>

			
					<div class="list-btn">
						<el-button class="login_btn" v-if="loginType==1||loginType==3||loginType==4" @click="submitForm('loginForm')">登录</el-button>
						<el-button class="login_btn" v-if="loginType==2" @click="imgAddClick">人脸识别登录</el-button>

						<div class="list-btn2">
							<router-link class="register_btn" :to="{path: '/register', query: {role: item.tableName,pageFlag:'register'}}" v-if="item.hasFrontRegister=='是'" v-for="(item, index) in roles2" :key="index">注册{{item.roleName.replace('注册','')}}</router-link>
							<router-link class="resetpwd_btn" :to="{path: '/register', query: {pageFlag:'security1'}}">重置密码</router-link>
							<a v-if="loginType==1" class="resetpwd_btn" @click="faceLoginChange">人脸识别登录</a>
							<a v-if="loginType==2||loginType==3||loginType==4" class="resetpwd_btn" @click="passwordLoginChange">用户密码登录</a>
						</div>
					</div>
				</div>
				<div class="idea1"></div>
				<div class="idea2"></div>
			</el-form>
		</div>
		<div v-if="flag" class="mask" style="position: fixed;z-index: 998;top: 0;right: 0;left: 0;bottom: 0;background: rgba(0,0,0,.5);"></div>
		<!-- option1 -->
		<div v-if="flag" class="verify-box">
			<span @click="flag = !flag" class="icon iconfont guanbi icon-guanbi1"></span>
			<div class="title">身份验证</div>
			<div id="option1"></div>
		</div>
		<imgAdd ref="imgAdd" @imgChange="imgChange"></imgAdd>
	</div>
</template>

<script>
	import 'animate.css';
import menu from '@/config/menu'
import imgAdd from "@/components/img";
import {
  Loading
} from 'element-ui'
export default {
	//数据集合
	data() {
		return {
            baseUrl: this.$config.baseUrl,
            loginType: 1,
			roleMenus: [],
			loginForm: {
				username: '',
				password: '',
				tableName: '',
			},
			role: '',
			roles: [],
			roles2: [],
			rules: {
				username: [
					{ required: true, message: '请输入账号', trigger: 'blur' }
				],
				password: [
					{ required: true, message: '请输入密码', trigger: 'blur' }
				]
			},
			codes: [{
				num: 1,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 2,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 3,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}, {
				num: 4,
				color: '#000',
				rotate: '10deg',
				size: '16px'
			}],
			flag: false,
			verifyCheck2: false,
			showPassword: false,
			indexBgUrl: ''
		}
	},
	components: {
		imgAdd
	},
	created() {
		this.$http.get('config/info?name=fLoginBackgroundImg',).then(rs=>{this.indexBgUrl = rs.data.data?rs.data.data.value:''})
		this.roleMenus = menu.list()
		for(let item in this.roleMenus) {
			if(this.roleMenus[item].hasFrontLogin=='是') {
				this.roles.push(this.roleMenus[item]);
			}
			if(this.roleMenus[item].hasFrontRegister=='是') {
				this.roles2.push(this.roleMenus[item]);
			}
		}
		
	},
	mounted() {
	},
	//方法集合
	methods: {
		randomString() {
			var len = 4;
			var chars = [
				'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
				'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v',
				'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G',
				'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R',
				'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2',
				'3', '4', '5', '6', '7', '8', '9'
			]
			var colors = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f']
			var sizes = ['14', '15', '16', '17', '18']
			
			var output = []
			for (var i = 0; i < len; i++) {
				// 随机验证码
				var key = Math.floor(Math.random() * chars.length)
				this.codes[i].num = chars[key]
				// 随机验证码颜色
				var code = '#'
				for (var j = 0; j < 6; j++) {
					var key = Math.floor(Math.random() * colors.length)
					code += colors[key]
				}
				this.codes[i].color = code
				// 随机验证码方向
				var rotate = Math.floor(Math.random() * 45)
				var plus = Math.floor(Math.random() * 2)
				if (plus == 1) rotate = '-' + rotate
				this.codes[i].rotate = 'rotate(' + rotate + 'deg)'
				// 随机验证码字体大小
				var size = Math.floor(Math.random() * sizes.length)
				this.codes[i].size = sizes[size] + 'px'
			}
		},
		getCurrentRow(row) {
			this.role = row.roleName;
		},
		imgAddClick() {
			if (this.roles.length!=1) {
				if (!this.role) {
					this.$message.error("请选择登录用户类型");
					return false;
				}
			} else {
				this.role = this.roles[0].roleName;
				this.loginForm.tableName = this.roles[0].tableName;
			}
			this.$refs.imgAdd.onTake()
		},
		imgChange(e) {
			this.faceLogin(e)
		},
		submitForm(formName) {
			if(this.loginType==1) {
				if (this.roles.length!=1) {
					if (!this.role) {
						this.$message.error("请选择登录用户类型");
						return false;
					}
				} else {
					this.role = this.roles[0].roleName;
					this.loginForm.tableName = this.roles[0].tableName;
				}
				if (!this.loginForm.username) {
					this.$message.error("请输入用户名");
					return;
				}
				if (!this.loginForm.password) {
					this.$message.error("请输入密码");
					return;
				}
			}

			this.flag = true
			this.$nextTick(()=>{
				this.setVerify(formName)
			})
		},
		passwordLoginChange() {
			this.loginType = 1
		},
		faceLoginChange() {
			this.loginType = 2
		},
		faceLogin(e) {
			let loading = null
			loading = Loading.service({
				target: this.$refs['roleMenuBox'],
				fullscreen: false,
				text: '人脸识别中，请稍等...'
			})
			this.$http.post(`${this.loginForm.tableName}/faceLogin?face=` + e,{}).then(res=>{
				if(res.data.code === 0) {
					localStorage.setItem('frontToken', res.data.token);
					localStorage.setItem('UserTableName', this.loginForm.tableName);
					localStorage.setItem('username', res.data.username);
					localStorage.setItem('frontSessionTable', this.loginForm.tableName);
					localStorage.setItem('frontRole', this.role);
					localStorage.setItem('keyPath', 0);
					this.$router.push('/');
					this.$message({
						message: '登录成功',
						type: 'success',
						duration: 1500,
					});
					if(loading) loading.close()
				} 
				else {
					this.$message.error(res.data.msg);
					if(loading) loading.close()
				}
			})
		},
		loginPost(formName) {
			this.$refs[formName].validate((valid) => {
				if (valid) {
					this.$http.get(`${this.loginForm.tableName}/login`, {params: this.loginForm}).then(res => {
						if (res.data.code === 0) {
							localStorage.setItem('frontToken', res.data.token);
							localStorage.setItem('UserTableName', this.loginForm.tableName);
							localStorage.setItem('username', this.loginForm.username);
							localStorage.setItem('frontSessionTable', this.loginForm.tableName);
							localStorage.setItem('frontRole', this.role);
							localStorage.setItem('keyPath', 0);
							this.$router.push('/');
							this.$message({
								message: '登录成功',
								type: 'success',
								duration: 1500,
							});
						} 
						else {
							this.$message.error(res.data.msg);
						}
					});
				} else {
					return false;
				}
			});
		},
		setVerify(formName) {
			// option1
			$("#option1").slideVerify({
				type: 2, //类型
				vOffset: 5,
				vSpace: 5,
				imgName: [{"name":"001.jpg","uid":1752033464451,"url":"http://codegen.caihongy.cn/20250709/ebb1e870fafe482380b4a71e8537d259.jpg","status":"success"}].map((item)=>{return item.url}),
				imgSize: {"width":"360px","height":"200px"},
				blockSize: {"width":"40px","height":"40px"},
				barSize: {"width":"360px","height":"40px"},
				ready: () => {},
				success: () => {
					setTimeout(()=>{
						this.flag = false
						this.loginPost(formName)
					},2500)
				}
			})
		},
    }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.login-container {
		background-repeat: no-repeat;
		background-size: 100% 100% !important;
		background: url(http://codegen.caihongy.cn/20250906/cbc81fd7aac24eeda3ab25df0431839b.jpg);
		display: flex;
		width: 100%;
		min-height: 100vh;
		justify-content: center;
		align-items: center;
		background-position: center center;
		position: relative;
		background: url(http://codegen.caihongy.cn/20250906/cbc81fd7aac24eeda3ab25df0431839b.jpg);
		.login_form {
			border-radius: 0;
			padding: 40px 40px;
			box-shadow: 0 0px 0px rgba(0, 0, 0, .5);
			margin: 0 auto 0 15%;
			z-index: 10;
			background: rgba(255,255,255,.5);
			width: 680px;
			height: auto;
			.login_form2 {
				width: 100%;
				.login-title {
					padding: 0 0 40px;
					margin: 0 0 30px 0;
					text-shadow: none;
					color: #000;
					background: url(http://codegen.caihongy.cn/20250906/c5990d1952674958937e5dc9d1face72.png) no-repeat left bottom;
					width: 100%;
					font-size: 20px;
					line-height: 1.5;
					text-align: center;
				}
				.list-item {
					margin: 0 auto 20px;
					display: flex;
					width: 100%;
					border-color: #ccc;
					border-width: 0 0 1px;
					align-items: center;
					border-style: dashed;
					.lable {
						color: #000;
						width: 100px;
						font-size: 16px;
						line-height: 40px;
						text-align: right;
					}
					input {
						border: 0px solid #ddd;
						border-radius: 4px;
						padding: 0 10px;
						box-shadow: none;
						color: #666;
						flex: 1;
						background: none;
						width: calc(100% - 100px);
						font-size: 16px;
						height: 44px;
					}
					input:focus {
						border: 0px solid #ddd;
						border-radius: 4px;
						padding: 0 10px;
						box-shadow: none;
						color: #666;
						flex: 1;
						background: none;
						width: calc(100% - 100px);
						font-size: 16px;
						height: 44px;
					}
					.password-box {
						flex: 1;
						display: flex;
						width: calc(100% - 100px);
						position: relative;
						align-items: center;
						input {
							border: 0px solid #ddd;
							border-radius: 4px;
							padding: 0 10px;
							box-shadow: none;
							color: #666;
							flex: 1;
							background: none;
							width: 100%;
							font-size: 16px;
							height: 44px;
						}
						input:focus {
							border: 0px solid #ddd;
							border-radius: 4px;
							padding: 0 10px;
							box-shadow: none;
							color: #666;
							flex: 1;
							background: none;
							width: 100%;
							font-size: 16px;
							height: 44px;
						}
						.iconfont {
							cursor: pointer;
							z-index: 1;
							color: #000;
							top: 0;
							font-size: 16px;
							line-height: 44px;
							position: absolute;
							right: 15px;
						}
					}
					input::placeholder {
						color: #123;
						font-size: 16px;
					}
				}
				.list-type {
					flex: 1;
					width: 100%;
					::v-deep .el-radio__input .el-radio__inner {
						background: rgba(53, 53, 53, 0);
						border-color: #333;
					}
					::v-deep .el-radio__input.is-checked .el-radio__inner {
						background: #6aac5a;
						border-color: #6aac5a;
					}
					::v-deep .el-radio__label {
						color: #333;
						font-size: 16px;
					}
					::v-deep .el-radio__input.is-checked+.el-radio__label {
						color: #6aac5a;
						font-size: 16px;
					}
				}
				.list-btn {
					padding: 0;
					margin: 30px auto;
					width: 100%;
					text-align: center;
					.login_btn {
						border: 0;
						cursor: pointer;
						padding: 0 24px;
						margin: 0 5px;
						color: #fff;
						font-size: 20px;
						transition: all 0s;
						border-radius: 0px;
						outline: none;
						background: #6aac5a;
						width: auto;
						min-width: 150px;
						height: 44px;
					}
					.login_btn:hover {
						opacity: 0.8;
					}
					.list-btn2 {
						padding: 0;
						margin: 20px auto;
						width: 100%;
						text-align: center;
						.register_btn {
							cursor: pointer;
							margin: 0 10px 10px 5px;
							color: #222;
							background: none;
							text-decoration: none;
							font-size: 16px;
							float: left;
						}
						.register_btn:hover {
							opacity: 0.5;
						}
						.resetpwd_btn {
							cursor: pointer;
							margin: 0 0 10px 5px;
							color: #333;
							background: none;
							text-decoration: none;
							font-size: 16px;
							float: right;
						}
						.resetpwd_btn:hover {
							opacity: 0.5;
						}
					}
				}
			}
			.idea1 {
				background: red;
				display: none;
				width: 100%;
				height: 40px;
			}
			.idea2 {
				background: blue;
				display: none;
				width: 100%;
				height: 40px;
			}
		}
	}
				// option1Style
				.verify-box {
					border-radius: 20px;
					padding: 0 24px 24px;
					transform: translate3d(-50%,-50%,0);
					z-index: 9999;
					top: 50%;
					left: 50%;
					background: #fff;
					position: fixed;
					.icon.guanbi {
						cursor: pointer;
						padding: 10px;
						z-index: 1;
						top: 0;
						font-size: 20px;
						position: absolute;
						right: 0;
					}
					.title {
						color: #000;
						font-size: 18px;
						line-height: 40px;
						text-align: center;
					}
					#option1 {
						::v-deep .verify-img-panel {
							border-radius: 4px;
							margin: 0 0 5px;
							width: 360px;
							position: relative;
							height: 200px;
							.verify-refresh {
								cursor: pointer;
								padding: 5px;
								z-index: 2;
								top: 0;
								position: absolute;
								right: 0;
								.iconfont {
									color: #fff;
									font-size: 20px;
									line-height: 1;
								}
							}
						}
						::v-deep .verify-bar-area {
							border: 1px solid #ddd;
							background: #FFFFFF;
							width: 360px;
							line-height: 40px;
							position: relative;
							text-align: center;
							height: 40px;
							.verify-msg {
								color: #333;
								font-size: 16px;
							}
							.verify-left-bar {
								cursor: pointer;
								border: 1px solid #ddd;
								top: -1px;
								left: -1px;
								background: #f0fff0;
								width: 40px;
								position: absolute;
								height: 40px;
								.verify-move-block {
									cursor: pointer;
									box-shadow: 0 0 2px #888888;
									top: 0;
									left: 0;
									background: #fff;
									width: 38px;
									position: absolute;
									height: 38px;
								}
							}
							.verify-left-bar.verify-left-bar-active {
								border: 1px solid #1a91ed;
								.verify-move-block {
									color: #fff !important;
									background: #1a91ed !important;
									.verify-icon {
										color: inherit;
										font-size: 18px;
									}
								}
							}
							.verify-left-bar.verify-left-bar-success {
								border: 1px solid rgb(92, 184, 92);
								.verify-move-block {
									color: #fff !important;
									background: rgb(92, 184, 92) !important;
								}
							}
							.verify-left-bar.verify-left-bar-error {
								border: 1px solid red;
								.verify-move-block {
									color: #fff !important;
									background: red !important;
								}
							}
						}
					}
				}
</style>
