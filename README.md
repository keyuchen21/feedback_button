# Feedback button

双击打开 `index.html` 即可试用。预览仅在当前页面显示感谢提示，控制台会输出测试数据。组件本身不存储数据，也不发起网络请求。

## 在其他项目中使用

复制 `feedback-button.js`，在页面中加载一次。支持在同一页放置多个实例。使用原生 Web Components、Popover 和 dialog，面向支持这些功能的现代浏览器。

```html
<script defer src="./feedback-button.js"></script>
<feedback-button data-message-id="42"></feedback-button>

<script>
  document.addEventListener('feedback', event => {
    const { rating, reasons, details } = event.detail;
    const messageId = event.target.dataset.messageId;
    // 在这里调用项目自己的反馈接口。
  });
</script>
```

选择 Good response 或 Bad response 都会打开弹窗，分别显示好评或差评理由。可以多选理由、填写文字，也可直接提交。点击 Submit feedback 后触发一次 feedback 事件，rating 为 good 或 bad，reasons 为所选英文标签数组，details 为输入原文。关闭弹窗不会发送事件。事件可冒泡。

组件不会自动附带聊天记录。

按钮和菜单的三个 SVG 轮廓取自用户指定的 ChatGPT 网页。字体使用系统字体。界面以 macOS Chrome 浅色外观为基准。弹窗按截图复现，好评、选中和提交后的行为是本地实现。
