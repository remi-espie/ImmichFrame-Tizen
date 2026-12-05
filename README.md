# ImmichFrame for TizenBrew

An unofficial TizenBrew application module that opens your existing ImmichFrame web app on a Samsung TV. It does not install ImmichFrame or connect directly to Immich: ImmichFrame must already be running on a server that the TV can reach.

## Set up

1. Deploy ImmichFrame using its [official documentation](https://immichframe.dev) and confirm its web app opens in a browser on your local network.
2. Make sure the TV can reach that same address. Enter the server's LAN IP address or a hostname resolvable by the TV, along with the port and any reverse-proxy base path. Do not enter `localhost` unless ImmichFrame runs on the TV.
3. Install this package as an application module in TizenBrew. TizenBrew serves the module; it is not a standalone Tizen package.
4. Launch **ImmichFrame** from TizenBrew. On first launch, enter the ImmichFrame base URL, such as `http://192.168.1.20:8080`, and choose **Connect**.

The URL is saved in the TizenBrew web app's local storage on the TV. Use the remote's red button or the on-screen **Settings** button to change it. The red key is registered with TizenBrew as `ColorF0Red`.

Use HTTPS if your ImmichFrame server is available over HTTPS. If the TV cannot load the page, verify that the URL works from another device on the same network and that the server/reverse proxy permits connections from the TV.

## Development and packaging

This is a static TizenBrew application module. To preview it locally, serve this directory over HTTP and open `index.html` in a browser. The browser must be able to reach your ImmichFrame server.

Run `npm pack` to create a package archive for publishing or local module testing. To make it available to other TizenBrew installations, publish the package to a registry/catalog accessible from your TizenBrew setup, then install it by its package name.

## References

- [TizenBrew module guide](https://github.com/reisxd/TizenBrew/blob/main/docs/MODULES.md)
- [ImmichFrame](https://github.com/immichFrame/ImmichFrame)

## License

This project is licensed under the [MIT License](LICENSE).
