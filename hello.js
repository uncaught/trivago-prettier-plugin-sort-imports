#!/usr/local/bin/node
import {inspect} from "util";

process.stdout.write(inspect({ foo: true }) + "\n");
