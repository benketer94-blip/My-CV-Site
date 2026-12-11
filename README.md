# Silver Sphere Persona

A personal website for Benjamin Keter, a programming student and pianist in Tavira, Portugal. The site uses a polished silver aesthetic with chrome spheres and embossed technology logos.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

Open [http://localhost:5180](http://localhost:5180). The development server uses port 5180 and will report an error rather than silently switching ports if it is already in use.

## Profile chat

The profile chat uses the Google Gemini API. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey), add it to the project-root `.env.local` file as `GEMINI_API_KEY=your-key`, and restart the development server. The key is read only by the server and must not be added to client code or committed to source control.
