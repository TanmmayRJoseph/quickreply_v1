console.log("Content script loaded -Extension Started");


// Find compose toolbar
function findCOmposeToolbar() {
    const selectors = [
        '.btC',
        '.aDh',
        '[role="dialog"]',
        '.gU.Up'
    ]

    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) return toolbar;

        return null;

    }

}


// Create AI button
function createAIButton() {
    const button = document.createElement('div')
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3'

    button.style.marginRight = '10px'
    button.innerHTML = 'AI Reply'
    button.setAttribute('role', 'button')
    button.setAttribute('data-tooltip', 'Generate AI reply')
    button.cssText = 'border-radius:10px'
    return button;
}

//get email content
function getEmailContent() {
    const selectors = [
        '.h7',
        '.a3s.aiL',
        '.gmail_quote',
        '[role="presentation"]'
    ]

    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) return content.innerText.trim();

        return '';
    }

}

// Inject button
function injectButton() {

    const existingButton = document.querySelector('.ai-reply-button');
    if (existingButton) existingButton.remove();


    const toolbar = findCOmposeToolbar();

    // if toolbar not found we will return
    if (!toolbar) {
        console.log("Toolbar not found");
        return
    }

    // if toolbar found we will inject the button
    console.log("Toolbar found")
    console.log("creating ai button")
    const button = createAIButton()

    button.classList.add('ai-reply-button')

    // TODO: adding click event listener we will also add the backend api call here
    button.addEventListener('click', async () => {
        console.log("AI button clicked")

        try {
            button.innerHTML = 'Generating...'
            button.disabled = true

            const emailContent = getEmailContent()
            console.log(emailContent)

            const response = await fetch('http://localhost:8080/api/email/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: 'professional'
                })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const generatedReply = await response.text();
            console.log(generatedReply)


            //composed box
            const composedBox = document.querySelector('[role="textbox"][g_editable="true"]')

            if (composedBox) {
                composedBox.focus()
                document.execCommand('insertText', false, generatedReply)
                // composedBox.value=generatedReply
            } else {
                console.error("Compose box not found")
                alert('Composed box not found')

            }
        } catch (err) {
            console.error("Error in generating reply")
            console.log(err)
        } finally {
            button.innerHTML = 'AI Reply'
            button.disabled = false
        }


    })

    toolbar.insertBefore(button, toolbar.firstChild)
}




const obs = new MutationObserver((mutations) => {
    // Mutation observer to detect changes in the DOM
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);



        const hasComposeELements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh,.btc,[role="dialog"]') || node.querySelector('.aDh,.btc,[role="dialog"]'))
        )

        // hasComposeELements is a boolean value
        if (hasComposeELements) {
            console.log("Compose elements found......");
            setTimeout(injectButton, 500)
        }
    }
})

//observing the DOM for changes
obs.observe(document.body, {
    childList: true,
    subtree: true
})