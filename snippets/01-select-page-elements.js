// 1. Save the model address and the page elements the program will use.

const MODEL_NAME = "gemini-3.6-flash";
const API_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`;

const storyForm = document.querySelector("#story-form");
const apiKeyInput = document.querySelector("#api-key");
const genreInput = document.querySelector("#genre");
const storyIdeaInput = document.querySelector("#story-idea");
const createButton = document.querySelector("#create-button");
const createButtonLabel = document.querySelector("#create-button-label");
const storyPanel = document.querySelector("#story-panel");
const storyOutput = document.querySelector("#story-output");
