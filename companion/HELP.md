# Lumens cameras

Controls Lumens PTZ, box and tracking cameras with VISCA over IP.

## Setting up the connection

- **Camera IP address**
- **Port**: 52381 unless you changed it on the camera.
- **Camera address**: 1 unless you changed it on the camera.
- **Camera type**: hides the actions and presets that your type of camera doesn't support. Choose "Other" to show everything.

VISCA over IP has no connection to check, so the status can be OK while the camera is off or the address is wrong.

Lumens has a more detailed guide. Search for "companion" on the [Lumens download page](https://www.lumens.com.tw/en/Download).

## Actions

| Group         | Actions                                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
| System        | Power, menu (on/off, enter, up, down, left, right), tally lamp on/off and colour                                   |
| Pan/Tilt      | Move in 8 directions with pan and tilt speeds from 1 (slow) to 24 (fast), stop, home, reset                        |
| Lens          | Zoom in/out/stop, focus near/far/stop with speeds from 1 (slow) to 7 (fast), auto and manual focus, one push focus |
| Exposure      | Mode, shutter, iris, gain, exposure compensation, backlight                                                        |
| White balance | Mode, one push, red and blue gain                                                                                  |
| Image         | Default or custom image mode, brightness, sharpness                                                                |
| Presets       | Save and recall presets 0 to 127                                                                                   |
| Mirror/flip   | Mirror, flip, or both                                                                                              |
| Auto tracking | On, off                                                                                                            |

Some actions only work in the matching camera mode:

- **Focus near/far and one push focus**: manual focus mode
- **Iris**: iris priority or manual exposure
- **Shutter**: shutter priority or manual exposure
- **Gain**: manual exposure
- **Exposure compensation up/down**: exposure compensation on
- **Backlight**: automatic exposure
- **One push white balance**: one push white balance mode
- **Red and blue gain**: manual white balance mode
- **Brightness**: custom image mode
- **Tally colours**: tally lamp on

Tracking cameras use presets 0, 1, 5 to 8, 80, 81, 95, 96, 99 and 121 to 123 for their own functions, so these can't be chosen for that camera type.
