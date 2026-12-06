// ---- Conversion des appareils de la 12 vers leur équivalent de la 11 (Auto Filter, Erosion)
const TEMPLATE_AF = "<AutoFilter Id=\"@@ID@@\">\r\n\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t<LomIdView Value=\"0\" />\r\n\t\t\t\t\t\t\t\t<IsExpanded Value=\"false\" />\r\n\t\t\t\t\t\t\t\t<On>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"true\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24778\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"64\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"127\" />\r\n\t\t\t\t\t\t\t\t\t</MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t</On>\r\n\t\t\t\t\t\t\t\t<ModulationSourceCount Value=\"0\" />\r\n\t\t\t\t\t\t\t\t<ParametersListWrapper LomId=\"0\" />\r\n\t\t\t\t\t\t\t\t<Pointee Id=\"24779\" />\r\n\t\t\t\t\t\t\t\t<LastSelectedTimeableIndex Value=\"5\" />\r\n\t\t\t\t\t\t\t\t<LastSelectedClipEnvelopeIndex Value=\"5\" />\r\n\t\t\t\t\t\t\t\t<LastPresetRef>\r\n\t\t\t\t\t\t\t\t\t<Value>\r\n\t\t\t\t\t\t\t\t\t\t<AbletonDefaultPresetRef Id=\"2\">\r\n\t\t\t\t\t\t\t\t\t\t\t<FileRef>\r\n\t\t\t\t\t\t\t\t\t\t\t\t<RelativePathType Value=\"5\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<RelativePath Value=\"Devices/Audio Effects/Auto Filter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<Path Value=\"F:/Programmes/Ableton Live 11 Suite/Resources/Core Library/Devices/Audio Effects/Auto Filter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<Type Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<LivePackName Value=\"Core Library\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<LivePackId Value=\"www.ableton.com/0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<OriginalFileSize Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<OriginalCrc Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t</FileRef>\r\n\t\t\t\t\t\t\t\t\t\t\t<DeviceId Name=\"AutoFilter\" />\r\n\t\t\t\t\t\t\t\t\t\t</AbletonDefaultPresetRef>\r\n\t\t\t\t\t\t\t\t\t</Value>\r\n\t\t\t\t\t\t\t\t</LastPresetRef>\r\n\t\t\t\t\t\t\t\t<LockedScripts />\r\n\t\t\t\t\t\t\t\t<IsFolded Value=\"false\" />\r\n\t\t\t\t\t\t\t\t<ShouldShowPresetName Value=\"true\" />\r\n\t\t\t\t\t\t\t\t<UserName Value=\"\" />\r\n\t\t\t\t\t\t\t\t<Annotation Value=\"\" />\r\n\t\t\t\t\t\t\t\t<SourceContext>\r\n\t\t\t\t\t\t\t\t\t<Value>\r\n\t\t\t\t\t\t\t\t\t\t<BranchSourceContext Id=\"0\">\r\n\t\t\t\t\t\t\t\t\t\t\t<OriginalFileRef>\r\n\t\t\t\t\t\t\t\t\t\t\t\t<FileRef Id=\"0\">\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<RelativePathType Value=\"5\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<RelativePath Value=\"Devices/Audio Effects/Auto Filter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<Path Value=\"F:/Programmes/Ableton Live 11 Suite/Resources/Core Library/Devices/Audio Effects/Auto Filter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<Type Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<LivePackName Value=\"Core Library\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<LivePackId Value=\"www.ableton.com/0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<OriginalFileSize Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<OriginalCrc Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t</FileRef>\r\n\t\t\t\t\t\t\t\t\t\t\t</OriginalFileRef>\r\n\t\t\t\t\t\t\t\t\t\t\t<BrowserContentPath Value=\"query:AudioFx#Auto%20Filter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<PresetRef>\r\n\t\t\t\t\t\t\t\t\t\t\t\t<AbletonDefaultPresetRef Id=\"0\">\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<FileRef>\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<RelativePathType Value=\"5\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<RelativePath Value=\"Devices/Audio Effects/Auto Filter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<Path Value=\"F:/Programmes/Ableton Live 11 Suite/Resources/Core Library/Devices/Audio Effects/Auto Filter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<Type Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<LivePackName Value=\"Core Library\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<LivePackId Value=\"www.ableton.com/0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<OriginalFileSize Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t<OriginalCrc Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t</FileRef>\r\n\t\t\t\t\t\t\t\t\t\t\t\t\t<DeviceId Name=\"AutoFilter\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t</AbletonDefaultPresetRef>\r\n\t\t\t\t\t\t\t\t\t\t\t</PresetRef>\r\n\t\t\t\t\t\t\t\t\t\t\t<BranchDeviceId Value=\"device:ableton:audiofx:AutoFilter\" />\r\n\t\t\t\t\t\t\t\t\t\t</BranchSourceContext>\r\n\t\t\t\t\t\t\t\t\t</Value>\r\n\t\t\t\t\t\t\t\t</SourceContext>\r\n\t\t\t\t\t\t\t\t<OverwriteProtectionNumber Value=\"2816\" />\r\n\t\t\t\t\t\t\t\t<LegacyMode Value=\"false\" />\r\n\t\t\t\t\t\t\t\t<LegacyFilterType>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24780\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t</LegacyFilterType>\r\n\t\t\t\t\t\t\t\t<FilterType>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24781\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t</FilterType>\r\n\t\t\t\t\t\t\t\t<CircuitLpHp>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24782\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t</CircuitLpHp>\r\n\t\t\t\t\t\t\t\t<CircuitBpNoMo>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24783\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t</CircuitBpNoMo>\r\n\t\t\t\t\t\t\t\t<Slope>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"true\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24784\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"64\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"127\" />\r\n\t\t\t\t\t\t\t\t\t</MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t</Slope>\r\n\t\t\t\t\t\t\t\t<Cutoff>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"43.3499603\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"20\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"135\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24785\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24786\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Cutoff>\r\n\t\t\t\t\t\t\t\t<CutoffLimit Value=\"135\" />\r\n\t\t\t\t\t\t\t\t<LegacyQ>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0.8199999928\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0.200000003\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"3\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24787\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24788\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</LegacyQ>\r\n\t\t\t\t\t\t\t\t<Resonance>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0.1379310191\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"1.25\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24789\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24790\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Resonance>\r\n\t\t\t\t\t\t\t\t<Morph>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24791\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24792\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Morph>\r\n\t\t\t\t\t\t\t\t<Drive>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"24\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24793\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24794\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Drive>\r\n\t\t\t\t\t\t\t\t<ModHub>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"-127\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"127\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24795\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24796\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</ModHub>\r\n\t\t\t\t\t\t\t\t<Attack>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"6\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0.1000000015\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"30\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24797\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24798\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Attack>\r\n\t\t\t\t\t\t\t\t<Release>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"200\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0.1000000015\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"400\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24799\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24800\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Release>\r\n\t\t\t\t\t\t\t\t<LfoAmount>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"30\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24801\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24802\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</LfoAmount>\r\n\t\t\t\t\t\t\t\t<Lfo>\r\n\t\t\t\t\t\t\t\t\t<Type>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24803\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t</Type>\r\n\t\t\t\t\t\t\t\t\t<Frequency>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0.1099999994\" />\r\n\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0.009999999776\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"10\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24804\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24805\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t</Frequency>\r\n\t\t\t\t\t\t\t\t\t<RateType>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24806\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t</RateType>\r\n\t\t\t\t\t\t\t\t\t<BeatRate>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"4\" />\r\n\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"21\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24807\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24808\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t</BeatRate>\r\n\t\t\t\t\t\t\t\t\t<StereoMode>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24809\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t</StereoMode>\r\n\t\t\t\t\t\t\t\t\t<Spin>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"0.5\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24810\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24811\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t</Spin>\r\n\t\t\t\t\t\t\t\t\t<Phase>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"360\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24812\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24813\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t</Phase>\r\n\t\t\t\t\t\t\t\t\t<Offset>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"360\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24814\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24815\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t</Offset>\r\n\t\t\t\t\t\t\t\t\t<IsOn>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"true\" />\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24816\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"64\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"127\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t</IsOn>\r\n\t\t\t\t\t\t\t\t\t<Quantize>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"false\" />\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24817\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"64\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"127\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t</Quantize>\r\n\t\t\t\t\t\t\t\t\t<BeatQuantize>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"2\" />\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24818\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t</BeatQuantize>\r\n\t\t\t\t\t\t\t\t\t<NoiseWidth>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"0.5\" />\r\n\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24819\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24820\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t</NoiseWidth>\r\n\t\t\t\t\t\t\t\t</Lfo>\r\n\t\t\t\t\t\t\t\t<SideChain>\r\n\t\t\t\t\t\t\t\t\t<OnOff>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"false\" />\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24821\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"64\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"127\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t</OnOff>\r\n\t\t\t\t\t\t\t\t\t<RoutedInput>\r\n\t\t\t\t\t\t\t\t\t\t<Routable>\r\n\t\t\t\t\t\t\t\t\t\t\t<Target Value=\"AudioIn/None\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<UpperDisplayString Value=\"No Output\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<LowerDisplayString Value=\"\" />\r\n\t\t\t\t\t\t\t\t\t\t</Routable>\r\n\t\t\t\t\t\t\t\t\t\t<Volume>\r\n\t\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Manual Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0.0003162277571\" />\r\n\t\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"15.8489332\" />\r\n\t\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24822\">\r\n\t\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24823\">\r\n\t\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t\t</Volume>\r\n\t\t\t\t\t\t\t\t\t</RoutedInput>\r\n\t\t\t\t\t\t\t\t\t<DryWet>\r\n\t\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Manual Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t\t<Max Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24824\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24825\">\r\n\t\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t\t</DryWet>\r\n\t\t\t\t\t\t\t\t</SideChain>\r\n\t\t\t\t\t\t\t</AutoFilter>";
const TEMPLATE_ER = "<Erosion Id=\"@@ID@@\">\r\n\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t<LomIdView Value=\"0\" />\r\n\t\t\t\t\t\t\t\t<IsExpanded Value=\"true\" />\r\n\t\t\t\t\t\t\t\t<On>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"true\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24783\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"64\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"127\" />\r\n\t\t\t\t\t\t\t\t\t</MidiCCOnOffThresholds>\r\n\t\t\t\t\t\t\t\t</On>\r\n\t\t\t\t\t\t\t\t<ModulationSourceCount Value=\"0\" />\r\n\t\t\t\t\t\t\t\t<ParametersListWrapper LomId=\"0\" />\r\n\t\t\t\t\t\t\t\t<Pointee Id=\"24784\" />\r\n\t\t\t\t\t\t\t\t<LastSelectedTimeableIndex Value=\"0\" />\r\n\t\t\t\t\t\t\t\t<LastSelectedClipEnvelopeIndex Value=\"2\" />\r\n\t\t\t\t\t\t\t\t<LastPresetRef><Value /></LastPresetRef>\r\n\t\t\t\t\t\t\t\t<LockedScripts />\r\n\t\t\t\t\t\t\t\t<IsFolded Value=\"false\" />\r\n\t\t\t\t\t\t\t\t<ShouldShowPresetName Value=\"true\" />\r\n\t\t\t\t\t\t\t\t<UserName Value=\"\" />\r\n\t\t\t\t\t\t\t\t<Annotation Value=\"\" />\r\n\t\t\t\t\t\t\t\t<SourceContext><Value /></SourceContext>\r\n\t\t\t\t\t\t\t\t<OverwriteProtectionNumber Value=\"2816\" />\r\n\t\t\t\t\t\t\t\t<Mode>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"2\" />\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24785\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t</Mode>\r\n\t\t\t\t\t\t\t\t<Freq>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"500\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"300\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"18000\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24786\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24787\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Freq>\r\n\t\t\t\t\t\t\t\t<Amplitude>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"200\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"200\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24788\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24789\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</Amplitude>\r\n\t\t\t\t\t\t\t\t<BandQ>\r\n\t\t\t\t\t\t\t\t\t<LomId Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t<Manual Value=\"1\" />\r\n\t\t\t\t\t\t\t\t\t<MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t\t<Min Value=\"0.1000000015\" />\r\n\t\t\t\t\t\t\t\t\t\t<Max Value=\"2.5\" />\r\n\t\t\t\t\t\t\t\t\t</MidiControllerRange>\r\n\t\t\t\t\t\t\t\t\t<AutomationTarget Id=\"24790\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</AutomationTarget>\r\n\t\t\t\t\t\t\t\t\t<ModulationTarget Id=\"24791\">\r\n\t\t\t\t\t\t\t\t\t\t<LockEnvelope Value=\"0\" />\r\n\t\t\t\t\t\t\t\t\t</ModulationTarget>\r\n\t\t\t\t\t\t\t\t</BandQ>\r\n\t\t\t\t\t\t\t</Erosion>";
// ---- Piste qui contient une position du fichier (pour dire où se trouvait un appareil)
let _cachePistes = { str: null, liste: [] };
function nomPiste(str, pos) {
  if (_cachePistes.str !== str) {
    const liste = [];
    for (const m of str.matchAll(/<(MidiTrack|AudioTrack|GroupTrack|ReturnTrack|MainTrack|MasterTrack)\b[^>]*>/g)) {
      const n = str.slice(m.index, m.index + 4000).match(/<EffectiveName Value="([^"]*)"/);
      let nom = n ? n[1] : '';
      nom = nom.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (a, d) => String.fromCharCode(+d)).replace(/&amp;/g, '&');
      if (m[1] === 'MainTrack' || m[1] === 'MasterTrack') nom = 'Master';
      else if (m[1] === 'ReturnTrack') nom = (nom || 'Retour') + ' (retour)';
      else if (!nom) nom = 'Piste sans nom';
      liste.push({ pos: m.index, nom });
    }
    _cachePistes = { str, liste };
  }
  const l = _cachePistes.liste;
  let a = 0, b = l.length - 1, r = -1;
  while (a <= b) { const mid = (a + b) >> 1; if (l[mid].pos <= pos) { r = mid; a = mid + 1; } else b = mid - 1; }
  return r >= 0 ? l[r].nom : 'Piste inconnue';
}
const hzVersCutoff = (hz) => Math.max(0, Math.min(135, 69 + 12 * Math.log2(hz / 440)));
const borne = (v, a, b) => Math.max(a, Math.min(b, v));
function convertirAvecGabarit(xml, state, cfg) {
  const abandon = new Set(), conv = {}, notes = [];
  const prem = (txt, re) => { const m = txt.match(re); return m ? m[1] : null; };
  const man = (b, n) => prem(b, new RegExp('<' + n + '>\\s*<LomId Value="0" />\\s*<Manual Value="([^"]*)"')) ?? prem(b, new RegExp('<' + n + ' Value="([^"]*)"'));
  const corps = (b, n) => { const m = b.match(new RegExp('<' + n + '>[\\s\\S]*?</' + n + '>')); return m ? m[0] : ''; };
  const idsDe = (txt) => [...txt.matchAll(/<(?:AutomationTarget|ModulationTarget) Id="(\d+)"/g)].map(m => m[1]);
  const setManual = (t, n, v) => t.replace(new RegExp('(<' + n + '>\\s*<LomId Value="0" />\\s*<Manual Value=")[^"]*(")'), '$1' + v + '$2');
  let nb = 0; const pistes = [];
  xml = xml.replace(new RegExp('<' + cfg.src + ' Id="(\\d+)">[\\s\\S]*?</' + cfg.src + '>', 'g'), (b, id, offset, str) => {
    const r = cfg.build(b, man);
    if (!r) return b;
    let t = cfg.tmpl.replace('@@ID@@', id);
    for (const k of Object.keys(r.vals)) if (r.vals[k] !== null && r.vals[k] !== undefined) t = setManual(t, k, r.vals[k]);
    for (const n of ['UserName', 'Annotation', 'IsExpanded', 'IsFolded']) {
      const v = prem(b, new RegExp('<' + n + ' Value="([^"]*)"'));
      if (v !== null) t = t.replace(new RegExp('<' + n + ' Value="[^"]*"'), '<' + n + ' Value="' + v + '"');
    }
    const carte = {};
    for (const [a, c, mode] of r.paires) {
      const ia = idsDe(corps(t, a)), ic = idsDe(corps(b, c));
      ia.forEach((x, i) => { if (ic[i]) carte[x] = ic[i]; });
      if (mode === 'drop') ic.forEach(x => abandon.add(x));
      else if (typeof mode === 'function' && ic[0]) conv[ic[0]] = mode;
    }
    const utilises = new Set(Object.values(carte));
    for (const x of idsDe(b)) if (!utilises.has(x)) abandon.add(x);
    t = t.replace(/(<(?:AutomationTarget|ModulationTarget) Id=")(\d+)(")/g, (m, p, x, s) => {
      if (!(x in carte)) carte[x] = String(state.nextId++);
      return p + carte[x] + s;
    });
    const pt = prem(b, /<Pointee Id="(\d+)"/);
    t = t.replace(/<Pointee Id="\d+"/, '<Pointee Id="' + (pt || String(state.nextId++)) + '"');
    (r.notes || []).forEach(n => notes.push(n));
    nb++; pistes.push(nomPiste(str, offset));
    return t;
  });
  if (nb) {
    for (const tag of ['AutomationEnvelope', 'ClipEnvelope']) {
      xml = xml.replace(new RegExp('[ \\t]*<' + tag + ' Id="\\d+">[\\s\\S]*?</' + tag + '>[ \\t]*\\r?\\n?', 'g'), (e) => {
        const p = e.match(/<PointeeId Value="(\d+)"/);
        if (!p) return e;
        if (abandon.has(p[1])) return '';
        if (conv[p[1]]) return e.replace(/(<FloatEvent [^>]*?Value=")([^"]*)(")/g, (m, a, v, c) => a + conv[p[1]](+v) + c);
        return e;
      });
    }
  }
  return { xml, nb, notes: [...new Set(notes)], pistes };
}
const CFG_AF = {
  src: 'AutoFilter2', tmpl: TEMPLATE_AF,
  build(b, man) {
    const type = +man(b, 'Filter_Type');
    if (!(type >= 0 && type <= 4)) return null;   // DJ, Comb, Vowel...: pas d'équivalent
    const notes = [];
    if ((+man(b, 'Lfo_Amount') || 0) || (+man(b, 'Envelope_Amount') || 0)) notes.push('LFO / enveloppe de l’Auto Filter ignorés');
    const dw = man(b, 'DryWet'); if (dw !== null && +dw < 1) notes.push('Dry/Wet de l’Auto Filter ignoré');
    if (+man(b, 'Filter_Circuit') || 0) notes.push('circuit de filtre non converti (remis sur Clean)');
    return {
      vals: { On: man(b, 'On') || 'true', FilterType: String(type), Cutoff: String(hzVersCutoff(+man(b, 'Filter_Frequency'))),
              Resonance: man(b, 'Filter_Resonance'), Morph: man(b, 'Filter_Morph'), Drive: man(b, 'Filter_Drive'),
              Slope: man(b, 'Filter_Slope') === '0' ? 'false' : 'true' },
      paires: [['On', 'On', 'garder'], ['FilterType', 'Filter_Type', 'garder'], ['Cutoff', 'Filter_Frequency', hzVersCutoff], ['Resonance', 'Filter_Resonance', 'garder'], ['Morph', 'Filter_Morph', 'drop'], ['Drive', 'Filter_Drive', 'drop']],
      notes };
  }
};
const CFG_ER = {
  src: 'Erosion2', tmpl: TEMPLATE_ER,
  build(b, man) {
    const blend = +man(b, 'NoiseBlend'), stereo = +man(b, 'StereoWidth');
    const mode = blend < 0.5 ? 0 : (stereo >= 0.5 ? 2 : 1);   // 0 = Sine, 1 = Noise, 2 = Wide Noise
    const notes = ['mode de l’Erosion déduit de Noise Blend / Stereo Width'];
    return {
      vals: { On: man(b, 'On') || 'true', Mode: String(mode), Freq: String(borne(+man(b, 'Frequency'), 300, 18000)),
              Amplitude: String(borne(+man(b, 'Amount') * 200, 0, 200)), BandQ: String(borne(+man(b, 'FilterWidth'), 0.1, 2.5)) },
      paires: [['On', 'On', 'garder'], ['Freq', 'Frequency', (v) => borne(v, 300, 18000)], ['Amplitude', 'Amount', (v) => borne(v * 200, 0, 200)], ['BandQ', 'FilterWidth', 'garder']],
      notes };
  }
};
function convertir(xml, opts) {
  opts = opts || {};
  const log = [];
  const n = (re) => (xml.match(re) || []).length;
  const warn = [], infos = [], details = { supprimes: [], convertis: [] };
  const etat = { nextId: +(xml.match(/<NextPointeeId Value="(\d+)"/) || [0, 0])[1] };
  if (opts.convertirEquivalents !== false) {
    for (const [cfg, nom] of [[CFG_AF, 'Auto Filter'], [CFG_ER, 'Erosion']]) {
      const q = convertirAvecGabarit(xml, etat, cfg);
      xml = q.xml;
      if (q.nb) { infos.push(nom + ' (12) converti en ' + nom + ' (11) : ' + q.nb + (q.notes.length ? ' (' + q.notes.join(', ') + ')' : '')); details.convertis.push({ nom: nom + ' (12) converti en ' + nom + ' (11)', pistes: q.pistes }); }
    }
    xml = xml.replace(/<NextPointeeId Value="\d+"/, '<NextPointeeId Value="' + etat.nextId + '"');
  }
  // Appareils propres à Ableton 12 : suppression du bloc + des automations liées
  const connus = {Roar:'Roar', AutoFilter2:'Auto Filter (version 12, type sans équivalent)', AutoPan2:'Auto Pan-Tremolo', AutoShift:'Auto Shift', Drift:'Drift', DrumCell:'Drum Cell', Erosion2:'Erosion (version 12, non convertie)', InstrumentMeld:'Meld', MidiCcControl:'CC Control', Shifter:'Shifter'};
  const proteges = ['PluginDevice','AudioEffectGroupDevice','MidiEffectGroupDevice','InstrumentGroupDevice','DrumGroupDevice','Amp','Delay','Eq8','Erosion','Gate','InstrumentVector','MultiSampler','StereoGain','Tuner'];
  const noms = Object.assign({}, connus);
  for (let n of (opts.extra || [])) {
    n = String(n).trim().replace(/^unknown class '?|'?$/gi, '');
    if (!n) continue;
    if (!/^[A-Za-z0-9]+$/.test(n) || proteges.includes(n)) { warn.push('Nom refusé : ' + n); continue; }
    noms[n] = n;
  }
  const supprimerBlocs = (tag, garder) => {
    const re = new RegExp('[ \\t]*<' + tag + ' Id="\\d+">[\\s\\S]*?</' + tag + '>[ \\t]*\\r?\\n?', 'g');
    const ids = new Set(); let nb = 0; const pistes = [];
    xml = xml.replace(re, (bloc, offset, str) => {
      if (garder && garder(bloc)) return bloc;
      nb++; pistes.push(nomPiste(str, offset));
      for (const m of bloc.matchAll(/<[\w.]*Target[\w.]* Id="(\d+)"|<Pointee Id="(\d+)"/g)) ids.add(m[1] || m[2]);
      return '';
    });
    let env = 0;
    if (nb) for (const t of ['AutomationEnvelope', 'ClipEnvelope']) {
      xml = xml.replace(new RegExp('[ \\t]*<' + t + ' Id="\\d+">[\\s\\S]*?</' + t + '>[ \\t]*\\r?\\n?', 'g'), (b) => {
        const p = b.match(/<PointeeId Value="(\d+)"/);
        if (p && ids.has(p[1])) { env++; return ''; }
        return b;
      });
    }
    return { nb, env, pistes };
  };
  const phrase = (nom, r) => nom + ' : ' + r.nb + ' supprimé(s)' + (r.env ? ', ' + r.env + ' automation(s) liée(s) supprimée(s)' : '');
  for (const tag of Object.keys(noms)) {
    const r = supprimerBlocs(tag);
    if (!r.nb) { if (!connus[tag]) warn.push('Aucun appareil « ' + tag + ' » trouvé dans le projet'); continue; }
    infos.push(phrase(noms[tag], r)); details.supprimes.push({ nom: noms[tag], pistes: r.pistes });
  }
  // Max for Live : le format des appareils M4L de la 12 (MxPatchRef) n'existe pas dans la 11 (MxDPatchRef)
  let m4l = { nb: 0, env: 0, pistes: [] };
  for (const tag of ['MxDeviceAudioEffect', 'MxDeviceMidiEffect', 'MxDeviceInstrument']) {
    const r = supprimerBlocs(tag, (b) => !b.includes('<MxPatchRef'));
    m4l.nb += r.nb; m4l.env += r.env; m4l.pistes.push(...r.pistes);
  }
  if (m4l.nb) { infos.push(phrase('Appareils Max for Live au format 12', m4l)); details.supprimes.push({ nom: 'Appareils Max for Live au format 12', pistes: m4l.pistes }); }
  // Saturator : "Oversampling" est un entier dans la 11 (0/1) et un booléen dans la 12
  xml = xml.replace(/<Saturator Id="\d+">[\s\S]*?<\/Saturator>/g, (b) => b.replace(/<Oversampling Value="true" \/>/g, '<Oversampling Value="1" />').replace(/<Oversampling Value="false" \/>/g, '<Oversampling Value="0" />'));
  xml = xml.replace(/<Ableton MajorVersion="5" MinorVersion="[^"]*"( SchemaChangeCount="[^"]*")? Creator="[^"]*"/,
    '<Ableton MajorVersion="5" MinorVersion="11.0_433" Creator="Ableton Live 11.0"');
  for (const a of ['SelectedToolPanel','SelectedTransformationName','SelectedGeneratorName','InitUpdateAreSlicesFromOnsetsEditableAfterRead'])
    xml = xml.replace(new RegExp(' ' + a + '="[^"]*"', 'g'), '');
  xml = xml.replace(/<ExpressionLanes>[\s\S]*?<\/ExpressionLanes>/g, '');
  xml = xml.replace(/<ContentLanes>[\s\S]*?<\/ContentLanes>/g, '');
  xml = xml.replace(/[ \t]*<IsExpressionSplitterOpen Value="[^"]*" \/>/g, '');
  xml = xml.replace(/<MainTrack\b/g, '<MasterTrack').replace(/<\/MainTrack>/g, '</MasterTrack>');
  xml = xml.replace(/(<MasterTrack\b[\s\S]*?<EffectiveName Value=")Main(")/, '$1Master$2');
  xml = xml.replace(/(<MasterTrack\b(?:(?!<\/MasterTrack>)[\s\S])*?<FreezeSequencer>(?:(?!<\/FreezeSequencer>)[\s\S])*?)<ClipSlotList>[\s\S]*?<\/ClipSlotList>/, '$1<ClipSlotList />');
  xml = xml.replace(/AutoColorPickerForReturnAndMainTracks/g, 'AutoColorPickerForReturnAndMasterTracks');
  xml = xml.split('AudioOut/Main').join('AudioOut/Master');
  xml = xml.split('<UpperDisplayString Value="Main" />').join('<UpperDisplayString Value="Master" />');
  xml = xml.replace(/<NoteAlgorithms>[\s\S]*?<\/NoteAlgorithms>/g, '');
  xml = xml.replace(/<AutomationModeButtonKeyMidi>[\s\S]*?<\/AutomationModeButtonKeyMidi>/g, '');
  xml = xml.replace(/(<GroupTrack\b[^>]*>(?:(?!<\/GroupTrack>)[\s\S])*?<FreezeSequencer>(?:(?!<\/FreezeSequencer>)[\s\S])*?)<ClipSlotList>[\s\S]*?<\/ClipSlotList>/g, '$1<ClipSlotList />');
  if (opts.supprimerGrooves) {
    const ids = [...xml.matchAll(/<Groove Id="(\d+)">/g)].map(m => m[1]);
    xml = xml.replace(/<Grooves>[\s\S]*?<\/Grooves>/, '<Grooves />');
    xml = xml.replace(/<DefaultGrooveId Value="\d+" \/>/, '<DefaultGrooveId Value="-1" />');
    for (const id of ids) xml = xml.split('<GrooveId Value="' + id + '" />').join('<GrooveId Value="-1" />');
  }
  return { xml, warn, infos, details };
}

// =====================================================================
// Interface
// =====================================================================
const $ = (id) => document.getElementById(id);

// Images : on essaie plusieurs extensions pour chaque nom de fichier du dossier images/
function chargerImage(nom, quandTrouvee) {
  const extensions = ['png', 'jpg', 'jpeg', 'webp', 'svg', 'gif'];
  let i = 0;
  const essai = () => {
    if (i >= extensions.length) return;
    const url = 'images/' + nom + '.' + extensions[i++];
    const img = new Image();
    img.onload = () => quandTrouvee(url);
    img.onerror = essai;
    img.src = url;
  };
  essai();
}
chargerImage('Typo_2', (url) => { const e = $('logo-gauche'); e.src = url; e.hidden = false; });
chargerImage('Robot', (url) => { const e = $('logo-droite'); e.src = url; e.hidden = false; });
chargerImage('Texturelabs_Metal_136L', (url) => { document.documentElement.style.setProperty('--fond', 'url("' + url + '")'); });

function dire(texte, erreur) {
  const s = $('statut');
  s.textContent = texte;
  s.classList.toggle('statut--erreur', !!erreur);
}

function remplir(idListe, lignes, vide) {
  const ul = $(idListe);
  ul.textContent = '';
  if (!lignes.length && vide) {
    const li = document.createElement('li');
    li.className = 'vide';
    li.textContent = vide;
    ul.appendChild(li);
  }
  for (const l of lignes) {
    const li = document.createElement('li');
    li.textContent = l;
    ul.appendChild(li);
  }
}

// Pistes concernées : « Roar : 2-Group, 5-Group (Bounce) ×2 »
function regrouper(pistes) {
  const n = {};
  pistes.forEach((p) => { n[p] = (n[p] || 0) + 1; });
  return Object.entries(n).map(([nom, k]) => (k > 1 ? nom + ' ×' + k : nom)).join(', ');
}
function remplirPistes(details) {
  const ul = $('liste-pistes');
  ul.textContent = '';
  const lignes = [];
  details.supprimes.forEach((d) => lignes.push([d.nom + ' (supprimé)', regrouper(d.pistes)]));
  details.convertis.forEach((d) => lignes.push([d.nom, regrouper(d.pistes)]));
  lignes.forEach(([titre, pistes]) => {
    const li = document.createElement('li');
    const b = document.createElement('strong');
    b.textContent = titre;
    const p = document.createElement('span');
    p.textContent = pistes;
    li.append(b, p);
    ul.appendChild(li);
  });
  $('details-pistes').hidden = !lignes.length;
  $('details-pistes').open = false;
}

let urlTelechargement = null;

async function convertirFichier(fichier) {
  if (!fichier) return;
  $('resultat').hidden = true;
  dire('Conversion en cours…');
  try {
    const xml = await new Response(fichier.stream().pipeThrough(new DecompressionStream('gzip'))).text();
    const m = xml.match(/<Ableton [^>]*MinorVersion="([^"]*)"/);
    if (!m) { dire('Ce fichier n’est pas un projet Ableton.', true); return; }
    if (!/^12/.test(m[1])) { dire('Ce projet n’a pas été créé avec Ableton 12 (version ' + m[1] + '). Il n’y a rien à convertir.', true); return; }

    const r = convertir(xml, {
      supprimerGrooves: $('opt-grooves').checked,
      extra: $('opt-extra').value.split(',')
    });

    const blob = await new Response(new Blob([r.xml]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
    if (urlTelechargement) URL.revokeObjectURL(urlTelechargement);
    urlTelechargement = URL.createObjectURL(blob);
    const nom = fichier.name.replace(/\.als$/i, '') + '_v11.als';
    const lien = $('telecharger');
    lien.href = urlTelechargement;
    lien.download = nom;
    lien.textContent = 'Télécharger ' + nom;

    const convertis = r.infos.filter((l) => /converti/.test(l));
    const supprimes = r.infos.filter((l) => !/converti/.test(l));
    remplir('liste-supprimes', supprimes, 'Aucun appareil supprimé.');
    remplirPistes(r.details);
    remplir('liste-convertis', convertis);
    $('bloc-convertis').hidden = !convertis.length;
    remplir('liste-notes', r.warn);
    $('bloc-notes').hidden = !r.warn.length;

    $('resultat').hidden = false;
    dire('Conversion terminée.');
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('resultat').scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'start' });
  } catch (e) {
    dire('La conversion a échoué : ' + e.message + '. Vérifie que le fichier est un projet .als enregistré par Ableton 12.', true);
  }
}

const zone = $('zone');
$('fichier').addEventListener('change', (e) => { convertirFichier(e.target.files[0]); e.target.value = ''; });
zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('survol'); });
zone.addEventListener('dragleave', () => zone.classList.remove('survol'));
zone.addEventListener('drop', (e) => {
  e.preventDefault();
  zone.classList.remove('survol');
  convertirFichier(e.dataTransfer.files[0]);
});
