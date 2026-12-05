# ImmichFrame for TizenBrew

An unofficial TizenBrew application module that opens your existing ImmichFrame web app on a Samsung TV. It does not install ImmichFrame or connect directly to Immich: ImmichFrame must already be running on a server that the TV can reach.

## Set up

1. Deploy ImmichFrame using its [official documentation](https://immichframe.dev) and confirm its web app opens in a browser on your local network.
2. Make sure the TV can reach that same address. Enter the server's LAN IP address or a hostname resolvable by the TV, along with the port and any reverse-proxy base path. Do not enter `localhost` unless ImmichFrame runs on the TV.
3. Put this project in a **public GitHub repository**. Keep `package.json`, `index.html`, `app.js`, and `style.css` at the repository root and on its default branch. TizenBrew loads GitHub modules through jsDelivr, so a private repository will not work.
4. On the TV, open TizenBrew's **Module Manager** (the green button), choose **Add GitHub Module**, and enter `OWNER/REPOSITORY` (for example, `remi/immichframe-tizen`). Enter only the owner and repository, not a URL and not `gh/`.
5. Return to the module list, launch **ImmichFrame**, then enter the ImmichFrame base URL, such as `http://192.168.1.20:8080`, and choose **Connect**.

The URL is saved in the TizenBrew web app's local storage on the TV. Use the remote's red button or the on-screen **Settings** button to change it. The red key is registered with TizenBrew as `ColorF0Red`.

If ImmichFrame stays black inside the app, press the red button and choose **Open directly**. This opens the saved URL as a top-level page instead of embedding it in an iframe, which can work around TV-browser iframe restrictions. Use the TV's Back button to return to the module settings.

Use HTTPS if your ImmichFrame server is available over HTTPS. If the TV cannot load the page, verify that the URL works from another device on the same network and that the server/reverse proxy permits connections from the TV.

## Development and publishing

This is a static TizenBrew application module, not a standalone Tizen app. TizenBrew's **Add GitHub Module** option retrieves the module files from the public repository through jsDelivr. You do not need to publish it to npm or create a GitHub Release.

To preview it locally, serve this directory over HTTP and open `index.html` in a browser. The browser must be able to reach your ImmichFrame server.

## References

- [TizenBrew module guide](https://github.com/reisxd/TizenBrew/blob/main/docs/MODULES.md)
- [ImmichFrame](https://github.com/immichFrame/ImmichFrame)

## License

This project is licensed under the [MIT License](LICENSE).
