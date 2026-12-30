# Feedback Button

A standalone web component for collecting positive and negative feedback. Users can choose **Good response** or **Bad response**, select one or more reasons, and add a comment. Both the reasons and the comment are optional.

## Try the demo

Open [index.html](index.html) in a modern browser. No installation or build step is required. After you submit feedback, the demo displays a thank-you message and logs the event data to the browser console.

## Add it to your project

Copy [feedback-button.js](feedback-button.js) into your project and load it once per page. You can use multiple buttons on the same page. Give each one a message ID to identify which response the user rated.

```html
<script defer src="./feedback-button.js"></script>
<feedback-button data-message-id="42"></feedback-button>

<script>
  document.addEventListener('feedback', event => {
    const { rating, reasons, details } = event.detail;
    const messageId = event.target.dataset.messageId;
    // Replace this example with a call to your feedback API.
    console.log({ messageId, rating, reasons, details });
  });
</script>
```

## Feedback event

Clicking **Submit feedback** dispatches one bubbling `feedback` event. Closing the dialog without submitting it dispatches none.

| Field in `event.detail` | Value |
| --- | --- |
| `rating` | `"good"` or `"bad"` |
| `reasons` | An array of selected labels, or `[]` if none were selected |
| `details` | The comment exactly as entered, or `""` if left blank |

The component does not store feedback, send network requests, or attach chat history. Your event handler decides what to save or send.

## Browser support and design

The component uses Web Components, the Popover API, and the native `<dialog>` element. It uses system fonts and was tested in Chrome on macOS in light mode.

The three SVG icon outlines come from the ChatGPT web interface. The dialog layout was recreated from screenshots. The selection and submission behavior is implemented locally.
