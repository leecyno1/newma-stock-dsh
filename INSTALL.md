# 股票研究插件安装

适配 DSH Web 0.2.2-rc.5。插件在侧栏提供选股、公司档案和策略验证的入口和本机连接检查。

下载附件或通过下面的命令安装。启用后，在侧栏打开「股票研究」。

```sh
dsh plugin --profile web add https://github.com/leecyno1/newma-stock-dsh/releases/download/v0.1.0-rc.1/newma-stock-dsh-0.1.0-rc.1.tgz
```

业务页面由另行提供的 Newma 股票研究服务运行。使用这些页面需要你已有业务服务的访问权，并按其安装说明在本机启动服务。仅安装这个公开附件可以打开 DSH 面板并检查连接，无法取得私有业务服务或数据。现有服务的构建和启动方法见随包 README.md。

安装包 SHA-256 为 `106de464b1b161deaf03ac23a24552f48a6b84fb91493ed3902be713ef18b143`。
