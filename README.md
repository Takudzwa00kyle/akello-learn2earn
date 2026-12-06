# Akello Learn2Earn

Akello Learn2Earn is a React and TypeScript prototype that demonstrates how students can discover a skill gap, complete a practical task, and receive a simulated wallet reward.

## Run the prototype

You need Node.js and npm installed.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). The app works in a desktop or mobile-sized browser window.

## Demo the student journey

1. Start on the Dashboard. The initial balances are **$2.50 EcoCash cash** and **$1.00 CAIMEX demo tokens**. CAIMEX tokens are separate from the EcoCash available balance.
2. Select **AI Skill Assessment** from the navigation.
3. On the assessment page, choose **View Task** on the **DO — Excel Data Entry Task** recommendation.
4. Review the workbook preview and select **Download file** if you want to inspect the sample workbook.
5. To demonstrate submission, select **Replace file** and choose a non-empty `.xlsx`, `.xls`, or `.csv` file. Any file with an accepted extension works; the prototype does not inspect its workbook contents.
6. Select **Complete task** and wait for the simulated payment processing.
7. The payment confirmation shows the transaction reference, EcoCash destination, **$1.00** reward, and updated **$3.50 EcoCash balance**. No real money is transferred.
8. Select **Back to dashboard** to see the updated cash balance and recent activity.

The task can only be rewarded once. Completing it adds one transaction, marks it completed, and persists the demo state in browser LocalStorage. Returning to the task shows the existing payment confirmation instead of paying again.

## Reset the demo

To restore the initial balances and replay the task, clear the app's saved data in the browser:

1. Open the browser's developer tools and select **Application** (Chrome/Edge) or **Storage** (Firefox).
2. Open **Local Storage** for the local Vite origin.
3. Delete the `akello-learn2earn-state` entry, then reload the page.

Alternatively, run this in the browser console on the app:

```js
localStorage.removeItem('akello-learn2earn-state');
location.reload();
```

## Useful commands

```powershell
npm run dev      # Start the development server
npm run build    # Type-check and create the production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Prototype limitations

- EcoCash and CAIMEX are demo wallets; no payment provider is connected.
- AI recommendations use deterministic mock assessment data; no real AI model is connected.
- File upload validation is simulated and checks the selected file's name and non-empty size, not the workbook's records or contents.
- Learn and Grow recommendations are shown as examples; those activities are not implemented.
