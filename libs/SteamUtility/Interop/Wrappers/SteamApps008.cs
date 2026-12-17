// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
using System;
using System.Runtime.InteropServices;
using SteamUtility.Interop.Interfaces;

namespace SteamUtility.Interop.Wrappers
{
    public class SteamApps008 : NativeWrapper<ISteamApps008>
    {
        [UnmanagedFunctionPointer(CallingConvention.ThisCall)]
        [return: MarshalAs(UnmanagedType.I1)]
        private delegate bool IsSubscribedAppNative(IntPtr thisPtr, uint gameId);

        public bool IsSubscribedApp(uint gameId)
        {
            return Call<bool, IsSubscribedAppNative>(
                NativeFunctions.IsSubscribedApp,
                InstanceAddress,
                gameId
            );
        }
    }
}
