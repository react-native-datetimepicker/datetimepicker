// @flow strict-local
import type {ViewProps, ColorValue, HostComponent} from 'react-native';
import type {CodegenTypes} from 'react-native';
import {codegenNativeComponent} from 'react-native';

type DateTimePickerEvent = $ReadOnly<{|
  timestamp: CodegenTypes.Double,
  utcOffset: CodegenTypes.Int32,
|}>;

type NativeProps = $ReadOnly<{|
  ...ViewProps,
  accentColor?: ?ColorValue,
  date?: ?CodegenTypes.Double,
  displayIOS?: CodegenTypes.WithDefault<
    'default' | 'spinner' | 'compact' | 'inline',
    'default',
  >,
  locale?: ?string,
  maximumDate?: ?CodegenTypes.Double,
  minimumDate?: ?CodegenTypes.Double,
  minuteInterval?: ?CodegenTypes.Int32,
  mode?: CodegenTypes.WithDefault<
    'date' | 'time' | 'datetime' | 'countdown',
    'date',
  >,
  onChange?: ?CodegenTypes.BubblingEventHandler<DateTimePickerEvent>,
  onPickerDismiss?: ?CodegenTypes.BubblingEventHandler<null>,
  textColor?: ?ColorValue,
  themeVariant?: CodegenTypes.WithDefault<
    'dark' | 'light' | 'unspecified',
    'unspecified',
  >,
  timeZoneName?: ?string,
  timeZoneOffsetInMinutes?: ?CodegenTypes.Double,
  enabled?: CodegenTypes.WithDefault<boolean, true>,
|}>;

export default (codegenNativeComponent<NativeProps>('RNDateTimePicker', {
  excludedPlatforms: ['android'],
  interfaceOnly: true,
}): HostComponent<NativeProps>);
